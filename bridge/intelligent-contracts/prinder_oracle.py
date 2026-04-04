import genlayer as gl
from typing import Literal

# Types for resolution
Outcome = Literal["PENDING", "SIDE_A", "SIDE_B", "UNDETERMINED"]

@gl.contract
class PrinderOracle:
    def __init__(self, 
                 question: str, 
                 side_a: str, 
                 side_b: str, 
                 evidence_url: str,
                 target_address: str):
        self.question = question
        self.side_a = side_a
        self.side_b = side_b
        self.evidence_url = evidence_url
        self.target_address = target_address
        self.status: Outcome = "PENDING"
        self.winner: Outcome = "PENDING"
        self.resolution_data = ""

    @gl.public.write
    def resolve(self):
        """
        Main resolution logic. This uses GenLayer's non-deterministic nodes
        to reach consensus on the outcome.
        """
        if self.status != "PENDING":
            return

        # 1. Fetch data using GenLayer's web fetcher
        # We fetch from the provided evidence URL and potentially general price sources
        web_data = gl.get_webpage(self.evidence_url)
        
        # 2. Use LLM consensus to evaluate the data
        # GenLayer will run this prompt across 5 validator nodes
        prompt = f"""
        You are a decentralized oracle validator for the Prinder Prediction Market.
        Your task is to resolve the following market outcome based on the provided evidence.

        Market Question: {self.question}
        Side A: {self.side_a}
        Side B: {self.side_b}
        Evidence Content: {web_data[:4000]}  # Limit content for token budget

        Instructions:
        1. Determine if the criteria for Side A or Side B has been met.
        2. If Side A is the winner, respond exactly with "SIDE_A".
        3. If Side B is the winner, respond exactly with "SIDE_B".
        4. If the evidence is insufficient, contradictory, or the market is a draw, respond with "UNDETERMINED".

        Response must be exactly one of: [SIDE_A, SIDE_B, UNDETERMINED]
        """

        # Execute prompt with consensus (GenLayer specific call)
        result = gl.exec_prompt(prompt, validators=5)
        
        # Update state
        self.winner = result.strip()
        self.status = "RESOLVED"
        self.resolution_data = f"Consensus reached by 5 validators. Result: {self.winner}"

        # 3. Trigger cross-chain bridge callback (Logic for Bridge Service to poll)
        # In GenLayer, we emit an event or update state that the bridge service polls.
        print(f"Market {self.question} resolved to {self.winner}")

    @gl.public.view
    def get_market_state(self) -> dict:
        return {
            "question": self.question,
            "status": self.status,
            "winner": self.winner,
            "evidence_url": self.evidence_url,
            "target_address": self.target_address,
            "resolution_data": self.resolution_data
        }

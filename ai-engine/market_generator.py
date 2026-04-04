import anthropic
import os
import json

class MarketGenerator:
    def __init__(self):
        self.client = anthropic.Anthropic(api_key=os.getenv("ANTHROPIC_API_KEY"))

    def generate_market_idea(self, market_data):
        """
        Uses Claude to generate a prediction market question based on current data
        """
        prompt = f"""
        You are a creative analyst for Prinder, a Tinder-style prediction market.
        Based on the following crypto price/news data, generate 3 engaging predication market questions.
        
        Data: {json.dumps(market_data)}
        
        Rules:
        - Must be binary (Yes/No)
        - Must be specific and verifiable
        - Must have a clear deadline (usually 24h or 7d)
        - Must be fun and "swipeable"
        
        Output format (JSON list):
        [
          {{
            "question": "Will Bitcoin break $100,000 by tomorrow midnight?",
            "sideA": "Yes, Bullish!",
            "sideB": "No, Not yet.",
            "evidence_url": "https://api.binance.com/api/v3/ticker/price?symbol=BTCUSDT"
          }}
        ]
        """

        try:
            message = self.client.messages.create(
                model="claude-3-haiku-20240307",
                max_tokens=1000,
                temperature=0.8,
                system="You are a prediction market expert. Output only valid JSON.",
                messages=[{"role": "user", "content": prompt}]
            )
            
            # Extract JSON from response
            content = message.content[0].text
            return json.loads(content)
        except Exception as e:
            print(f"Error generating market idea: {e}")
            return []

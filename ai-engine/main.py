import os
import time
from dotenv import load_dotenv
from web3 import Web3
from data_fetcher import DataFetcher
from market_generator import MarketGenerator

load_dotenv()

# Base Sepolia Configuration
RPC_URL = os.getenv("RPC_URL")
PRIVATE_KEY = os.getenv("PRIVATE_KEY")
FACTORY_ADDRESS = os.getenv("PRINDER_FACTORY_ADDRESS")

w3 = Web3(Web3.HTTPProvider(RPC_URL))
account = w3.eth.account.from_key(PRIVATE_KEY)

# Factory ABI
FACTORY_ABI = [
    {
        "inputs": [
            {"internalType": "string", "name": "_question", "type": "string"},
            {"internalType": "string", "name": "_sideA", "type": "string"},
            {"internalType": "string", "name": "_sideB", "type": "string"},
            {"internalType": "string", "name": "_evidenceUrl", "type": "string"},
            {"internalType": "uint256", "name": "_duration", "type": "uint256"}
        ],
        "name": "createMarket",
        "outputs": [{"internalType": "address", "name": "", "type": "address"}],
        "stateMutability": "nonpayable",
        "type": "function"
    }
]

def deploy_market(market_idea):
    """
    Calls the PrinderFactory on Base Sepolia to create a new market
    """
    print(f"🚀 Deploying new market: {market_idea['question']}")
    
    contract = w3.eth.contract(address=FACTORY_ADDRESS, abi=FACTORY_ABI)
    
    # 24h duration
    duration = 86400
    
    tx = contract.functions.createMarket(
        market_idea['question'],
        market_idea['sideA'],
        market_idea['sideB'],
        market_idea['evidence_url'],
        duration
    ).build_transaction({
        'from': account.address,
        'nonce': w3.eth.get_transaction_count(account.address),
        'gas': 2000000,
        'gasPrice': w3.eth.gas_price
    })
    
    signed_tx = w3.eth.account.sign_transaction(tx, private_key=PRIVATE_KEY)
    tx_hash = w3.eth.send_raw_transaction(signed_tx.rawTransaction)
    print(f"✅ Market created! Transaction Hash: {tx_hash.hex()}")

def main():
    fetcher = DataFetcher()
    generator = MarketGenerator()

    while True:
        print("🔍 Scanning market data for fresh ideas...")
        market_data = fetcher.get_crypto_prices()
        trending_news = fetcher.get_trending_news()
        
        context = {
            "prices": market_data,
            "news": trending_news
        }
        
        ideas = generator.generate_market_idea(context)
        
        if ideas:
            # For demo, just deploy the first idea every hour
            deploy_market(ideas[0])
        
        # Sleep for 1 hour (3600 seconds)
        print("😴 AI Engine sleeping for 1 hour...")
        time.sleep(3600)

if __name__ == "__main__":
    main()

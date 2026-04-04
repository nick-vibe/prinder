import requests
import json

class DataFetcher:
    def __init__(self):
        self.coingecko_base = "https://api.coingecko.com/api/v3"

    def get_crypto_prices(self, ids=["bitcoin", "ethereum", "solana"]):
        """
        Fetches current prices and 24h changes for a list of cryptocurrencies
        """
        url = f"{self.coingecko_base}/simple/price"
        params = {
            "ids": ",".join(ids),
            "vs_currencies": "usd",
            "include_24hr_change": "true"
        }
        
        try:
            response = requests.get(url, params=params)
            response.raise_for_status()
            return response.json()
        except Exception as e:
            print(f"Error fetching prices: {e}")
            return {}

    def get_trending_news(self):
        """
        Mock for fetching trending crypto news/sentiment
        """
        return [
            "Bitcoin approach $100k milestone",
            "Ethereum layer 2 adoption increasing",
            "Solana ecosystem seeing massive DEX volume"
        ]

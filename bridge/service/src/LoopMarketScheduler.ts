import { ethers } from 'ethers';

/**
 * Automatically creates recurring crypto markets (e.g. BTC/ETH hourly price targets)
 */
export class LoopMarketScheduler {
    private wallet: ethers.Wallet;
    private factoryAddress: string;

    constructor(wallet: ethers.Wallet) {
        this.wallet = wallet;
        this.factoryAddress = process.env.PRINDER_FACTORY_ADDRESS!;
    }

    public async createDailyMarkets() {
        console.log('🤖 Creating automated daily markets...');
        
        try {
            await this.createMarket(
                "Will ETH price be above $4,000 in 24 hours?",
                "Yes (> $4000)",
                "No (<= $4000)",
                "https://api.binance.com/api/v3/ticker/price?symbol=ETHUSDT",
                86400
            );

            await this.createMarket(
                "Will BTC price be above $100,000 in 24 hours?",
                "Yes (> $100k)",
                "No (<= $100k)",
                "https://api.binance.com/api/v3/ticker/price?symbol=BTCUSDT",
                86400
            );

            console.log('✅ Automated markets successfully initialized.');
        } catch (error) {
            console.error('❌ Failed to create automated markets:', error);
        }
    }

    private async createMarket(
        question: string,
        sideA: string,
        sideB: string,
        evidenceUrl: string,
        duration: number
    ) {
        const factoryAbi = [
            "function createMarket(string _question, string _sideA, string _sideB, string _evidenceUrl, uint256 _duration) external returns (address)"
        ];
        
        const factoryContract = new ethers.Contract(this.factoryAddress, factoryAbi, this.wallet);

        try {
            console.log(`📡 Creating market: ${question}`);
            const tx = await factoryContract.createMarket(question, sideA, sideB, evidenceUrl, duration);
            const receipt = await tx.wait();
            console.log(`✅ Market created: ${receipt.hash}`);
        } catch (error) {
            console.error(`❌ Failed to create market on EVM:`, error);
        }
    }
}

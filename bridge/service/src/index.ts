import dotenv from 'dotenv';
import { ethers } from 'ethers';
import cron from 'node-cron';
import { EvmToGenLayer } from './EvmToGenLayer';
import { AutoResolver } from './AutoResolver';
import { LoopMarketScheduler } from './LoopMarketScheduler';

dotenv.config();

/**
 * Prinder Bridge Service
 * 
 * - Monitors Base Sepolia for MarketCreated events -> Deploys GenLayer Oracle
 * - Monitors GenLayer Oracle for Resolution -> Relays to Base Sepolia
 * - Periodically creates new price markets (Lazy mode)
 */
async function main() {
    console.log('🚀 Starting Prinder Bridge Service...');

    const provider = new ethers.JsonRpcProvider(process.env.RPC_URL);
    const wallet = new ethers.Wallet(process.env.PRIVATE_KEY!, provider);

    const evmToGenLayer = new EvmToGenLayer(wallet);
    const autoResolver = new AutoResolver(wallet);
    const marketScheduler = new LoopMarketScheduler(wallet);

    // 1. Listen for new markets on EVM
    console.log('📡 Listening for MarketCreated events on Base Sepolia...');
    evmToGenLayer.startListening();

    // 2. Poll GenLayer for resolutions
    // We poll every 30 seconds for simplicity in this demo
    cron.schedule('*/30 * * * * *', async () => {
        console.log('🔍 Checking GenLayer for pending resolutions...');
        await autoResolver.checkResolutions();
    });

    // 3. Automated market creation (Hourly)
    cron.schedule('0 * * * *', async () => {
        console.log('🤖 Running Automated Market Scheduler...');
        await marketScheduler.createDailyMarkets();
    });

    console.log('✅ Bridge Service fully operational.');
}

main().catch((error) => {
    console.error('💥 Critical Error in Bridge Service:', error);
    process.exit(1);
});

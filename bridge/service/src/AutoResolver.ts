import { ethers } from 'ethers';
import axios from 'axios';

/**
 * Monitors GenLayer and relays results back to Base Sepolia
 */
export class AutoResolver {
    private wallet: ethers.Wallet;
    private factoryAddress: string;

    constructor(wallet: ethers.Wallet) {
        this.wallet = wallet;
        this.factoryAddress = process.env.PRINDER_FACTORY_ADDRESS!;
    }

    public async checkResolutions() {
        console.log('🔄 Checking resolutions for pending markets...');
        
        // In a real implementation, we would query the GenLayer node
        // for all currently resolving oracles.
        // For this demo, we simulate a mock response.
        
        try {
            // Mocking a successful resolution for demo purposes
            // const resolvedMarkets = await this.fetchResolvedMarketsFromGenLayer();
            
            // for (const result of resolvedMarkets) {
            //     await this.relayToEvm(result.marketAddress, result.winner);
            // }
            
            console.log('✅ Resolutions check complete.');
        } catch (error) {
            console.error('❌ Error during resolution check:', error);
        }
    }

    private async relayToEvm(marketAddress: string, winner: number) {
        console.log(`🌉 Relaying resolution for ${marketAddress} to Base Sepolia...`);
        
        const factoryAbi = [
            "function resolveMarket(address _market, uint8 _winner) external"
        ];
        
        const factoryContract = new ethers.Contract(this.factoryAddress, factoryAbi, this.wallet);

        try {
            const tx = await factoryContract.resolveMarket(marketAddress, winner);
            await tx.wait();
            console.log(`✅ Market ${marketAddress} resolved on EVM: ${tx.hash}`);
        } catch (error) {
            console.error(`❌ Failed to relay resolution to EVM:`, error);
        }
    }
}

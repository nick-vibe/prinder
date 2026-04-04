import { ethers } from 'ethers';
import axios from 'axios';

/**
 * Listens for new markets on EVM and prepares GenLayer counterparts
 */
export class EvmToGenLayer {
    private wallet: ethers.Wallet;
    private factoryAddress: string;

    constructor(wallet: ethers.Wallet) {
        this.wallet = wallet;
        this.factoryAddress = process.env.PRINDER_FACTORY_ADDRESS!;
    }

    public startListening() {
        const factoryAbi = [
            "event MarketCreated(address indexed marketAddress, string question, string sideA, string sideB, uint256 endTime)"
        ];
        
        const factoryContract = new ethers.Contract(this.factoryAddress, factoryAbi, this.wallet);

        factoryContract.on("MarketCreated", async (marketAddress, question, sideA, sideB, endTime) => {
            console.log(`🆕 New Market Created on Base Sepolia: ${marketAddress}`);
            console.log(`❓ Question: ${question}`);

            // Deploy GenLayer Oracle (via Bridge Service -> GenLayer Node)
            // For this demo, we simulate the GenLayer contract deployment
            await this.deployGenLayerOracle(marketAddress, question, sideA, sideB);
        });
    }

    private async deployGenLayerOracle(marketAddress: string, question: string, sideA: string, sideB: string) {
        console.log(`🏗️ Deploying GenLayer Oracle for Market: ${marketAddress}`);
        
        try {
            // Simulated GenLayer deployment request
            // In a real GenLayer environment, we would use the GenLayer SDK/API
            const payload = {
                contract_path: "bridge/intelligent-contracts/prinder_oracle.py",
                args: [question, sideA, sideB, "https://api.coingecko.com/api/v3/coins/ethereum", marketAddress]
            };

            // const response = await axios.post(`${process.env.GENLAYER_NODE_URL}/deploy`, payload);
            // console.log(`✅ GenLayer Oracle Deployed at: ${response.data.contract_address}`);
            
            console.log(`✅ GenLayer Oracle Deployment simulated for demo purposes.`);
        } catch (error) {
            console.error(`❌ Failed to deploy GenLayer Oracle:`, error);
        }
    }
}

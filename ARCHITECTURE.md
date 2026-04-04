# 🏗️ ARCHITECTURE.md: Prinder System Blueprint

## 📂 Folder Structure
- `/contracts`: Core Solidity smart contracts (Base Sepolia).
  - `PrinderFactory.sol`: Deploys markets and routes resolution.
  - `PrinderMarket.sol`: Individual market logic (betting/claiming).
  - `BridgeReceiver.sol`: LayerZero V2 message reception.
- `/bridge`: Cross-chain communication layer.
  - `/intelligent-contracts`: GenLayer oracles (Python).
  - `/service`: TypeScript relayer.
- `/ai-engine`: Claude API integration for automated market creation (Python).
- `/frontend`: Next.js 15 application (App Router).

## 🔄 Data Flow: Resolution Cycle
1. **Request**: `PrinderMarket` ends or `PrinderFactory` initiates resolution.
2. **Detection**: `bridge/service` (TypeScript) detects the event on Base Sepolia.
3. **Deployment**: `bridge/service` deploys the GenLayer Intelligent Contract (`prinder_oracle.py`).
4. **Consensus**: GenLayer runs the oracle across 5 LLM nodes to resolve the market based on `evidence_url`.
5. **Callback**: `bridge/service` polls GenLayer for the result and calls `resolveMarket` on `PrinderFactory` (Base Sepolia).
6. **Execution**: `PrinderMarket` status updates; users can `claim()` their parimutuel share.

## 🤖 Market Creation Cycle
1. **Monitoring**: `ai-engine/main.py` scans crypto data sources.
2. **Ideation**: Claude generates new market questions in JSON format.
3. **Drafting**: `ai-engine` calls `PrinderFactory` to deploy the new market on Base.
4. **UX**: The new market appears instantly in the `frontend` SwipeDeck.

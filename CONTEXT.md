# 🧠 CONTEXT.md: Prinder Memory Checkpoint

## 📍 Current State
- The Prinder monorepo is fully scaffolded and implemented across all four key domains: **Contracts, Bridge, AI-Engine, Frontend**.
- Core logic for parimutuel betting and LLM-driven resolution is in place.
- **Privy** credentials have been integrated into frontend `.env.local` and bridge/service `.env`.
- References repos are restored in `_reference/` and added to `.gitignore`.

## 🛠️ Key Implementation Details
- **Frontend**: Next.js 15, React 19, Framer Motion, Wagmi v2, Privy Auth.
- **Blockchain**: Base Sepolia (EVM) and GenLayer (Intelligent Contracts).
- **Oracle**: Multi-node LLM consensus using Python blocks on GenLayer.
- **Market Generation**: Autonomous hourly loop using Anthropic Claude.

## 🚀 What's Next
- **Final Wiring**: Ensure the bridge service correctly interfaces with the frontend for direct interaction (currently set up for automated flow).
- **RPC/Keys**: The placeholder private keys in `.env` files should be replaced with real testnet accounts for formal deployment.
- **Contract Addresses**: Once deployed to Base Sepolia, update the `bridge/service/.env` and `frontend/` constants with finalized contract addresses.

## 🛑 Hallucination Protection (Keep in mind):
- **MockPRND**: The token used is `PRND`, not `USDL` (this was rebranded).
- **Base Sepolia**: The current primary target chain (ID 84532).
- **GenLayer**: Resolution is *not* deterministic – it relies on the Intelligent Contract's `consensus` block.
- **References**: Always consult `_reference/gnothi-ows` for the baseline bridge/intelligent contract pattern and `_reference/PredicctSwipe` for the frontend/swipe logic.

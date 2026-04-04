# 📋 PLAN.md: Prinder Project Roadmap

## Phase 1: Foundation
- [x] Scaffold monorepo structure (`contracts/`, `frontend/`, `bridge/`, `ai-engine/`)
- [x] Implement core Solidity contracts (**Base Sepolia**)
- [x] Implement GenLayer "Intelligent Contract" oracle (**Python**)

## Phase 2: Services
- [x] Build Bridge Service (`TypeScript`)
  - [x] EVM Event Listener
  - [x] GenLayer Deployment logic
  - [x] Resolution Relay
- [x] Implement AI Market Engine (**Python**)
  - [x] Data Fetching (CoinGecko/Binance)
  - [x] Market Generation (Claude-3-Haiku)
  - [x] Autonomous Deployment loop

## Phase 3: Frontend UX
- [x] Scaffold Next.js 15 Frontend
- [x] Define "Fire" Design System (Tailwind/Framer Motion)
- [x] Implement `SwipeDeck` and `SwipeCard` core interaction
- [x] Build `BetModal`, `Leaderboard`, and `Profile` components
- [x] Integrate **Privy** and **Wagmi** for authentication

## Phase 4: Final Wiring & Deployment
- [ ] Connect Frontend to Bridge API (Final Wiring)
- [ ] Deploy contracts to Base Sepolia Mainnet/official Testnet RPCs
- [ ] Deploy Intelligent Contracts to GenLayer Testnet
- [ ] Live Production Testing

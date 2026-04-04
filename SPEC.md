# 📊 SPEC.md: Prinder Technical Specification

## 🔮 High-Level Goals
- To build a Tinder-style prediction market where users "swipe" to bet on binary outcomes (Yes/No).
- To utilize **GenLayer Intelligent Contracts** for trustless, consensus-driven market resolution via LLMs.
- To maintain a high-frequency, autonomous market lifecycle using AI-driven question generation.

## ⚙️ Technical Constraints
- **Chain Integration**: EVM-compatible contracts on **Base Sepolia**; Intelligent Contracts on **GenLayer**.
- **Payout Model**: Parimutuel pool system where winners share the total pool proportionally to their stake.
- **Scoring**: Integrated **SCEMSCoring** logic for accuracy adjustments.
- **Resolution**: Resolution must be decentralized, requiring a consensus of at least 5 LLM nodes on GenLayer.
- **Authentication**: Integrated **Privy** for seamless wallet and social login.
- **Monorepo Structure**: All services (contracts, bridge, ai-engine, frontend) must coexist in a single monorepo for synchronized development.

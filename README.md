# Sentryn

Sentryn is an agentic commerce platform for Arc Testnet where autonomous AI agents discover services, budget spend in USDC, stream micropayments for metered APIs, escrow larger deliverables, and leave an onchain audit trail through a credit ledger.

## Architecture

```text
+---------------------+      +-------------------+      +----------------------+
| Next.js Dashboard   |<---->| Express API       |<---->| Circle Wallets / LLM |
| Socket.IO feed      |      | Agent runtime     |      | Anthropic / Gateway  |
+----------+----------+      +-----+-------------+      +----------+-----------+
           |                       |                               |
           v                       v                               v
   +---------------+      +-------------------+         +----------------------+
   | Arc Contracts |<---->| Demo Services     |         | Postgres + Redis     |
   | Registry      |      | Pricing / Report  |         | Agent/task state     |
   | Marketplace   |      | Storage           |         | Queue + activity log |
   | Nanopay       |      +-------------------+         +----------------------+
   | Escrow        |
   | Ledger        |
   +---------------+
```

## Demo Video

Add your recorded demo link here.

## Quickstart

1. Copy `.env.example` to `.env` and fill the Circle, Anthropic, and deployment values.
2. Start infrastructure with `docker compose up -d`.
3. Install dependencies with `npm install`.
4. Deploy contracts with `npm run deploy --workspace contracts`.
5. Seed marketplace listings with `npm run seed --workspace contracts`.
6. Start demo services with the workspace scripts under `demo-services/*`.
7. Start the backend with `npm run dev --workspace backend`.
8. Start the frontend with `npm run dev --workspace frontend`.
9. Open `http://localhost:3000/dashboard`.

## Contract Addresses

- AgentRegistry: https://testnet.arcscan.app/address/0xa692de4566f793e299cf61b24096e10bacfcc1c4
- ServiceMarketplace: https://testnet.arcscan.app/address/0xad5b998b705027d668ba17b63d45ee21741641ee
- NanopaymentChannel: https://testnet.arcscan.app/address/0x58ed65a1374bbbcdb3c309b201684edbb6d3ba5e
- AgentEscrow: https://testnet.arcscan.app/address/0x2afc7770b07c71492d0174657c4f7c2b2a89aee1
- CreditLedger: https://testnet.arcscan.app/address/0x657d9d9402830cd08dff2455027cc1e1b049b7f1

## Circle Tools Used

- Circle Wallets (Developer-Controlled): provisions an agent wallet per agent, signs approvals, transfers USDC, and signs typed payment messages for nanopayments.
- USDC on Arc: settlement asset for channels, escrow, treasury flows, and wallet balances.
- Nanopayments: modeled through the `NanopaymentChannel` contract using signed cumulative balances for per-call APIs.
- Circle Gateway: adapter stub included for treasury routing and future shared liquidity operations.
- CCTP / Bridge Kit: backend tool stub included for cross-chain USDC movement when an agent needs non-Arc liquidity.

## Circle Product Feedback

### Why we chose these products

- Circle Wallets (Developer-Controlled): agent autonomy requires wallets the backend can use without per-transaction user approval.
- Nanopayments: sub-cent service pricing is only credible if settlement overhead stays low.
- USDC on Arc: deterministic finality and USDC-native gas fit the payment-heavy agent loop.
- Circle Gateway: treasury routing matters once many agents share platform liquidity.
- CCTP with Bridge Kit: cross-chain service discovery becomes much simpler if the platform bridges on behalf of the user.

### What worked well

- Arc network configuration is straightforward: one RPC, one explorer, and native USDC-based gas makes onboarding clear.
- The USDC ERC-20 compatibility layer simplifies contract code because normal allowance flows still work.
- The overall Circle stack maps cleanly onto agentic commerce primitives.

### What could be improved

- Wallets examples for fully autonomous agent backends on Arc are still sparse; deeper end-to-end examples would reduce integration time.
- A more explicit typed-data signing guide for developer-controlled wallets on Arc would help nanopayment implementations.
- Gateway and CCTP examples that focus on agent or treasury automation would be useful for hackathon teams.

### Recommendations

- Publish a reference “agent wallet + approvals + typed data signing + settlement” app for Arc.
- Add Arc-specific Circle Wallets recipes showing common contract approval and transfer patterns.
- Provide a hackathon starter that combines Wallets, Arc contracts, and real-time dashboard instrumentation.

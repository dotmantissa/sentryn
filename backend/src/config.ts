import "dotenv/config";
import { z } from "zod";

const envSchema = z.object({
  ARC_RPC_URL: z.string().url().default("https://rpc.testnet.arc.network"),
  ARC_CHAIN_ID: z.coerce.number().default(5042002),
  ARC_EXPLORER_URL: z.string().url().default("https://testnet.arcscan.app"),
  BACKEND_URL: z.string().url().default("http://localhost:4000"),
  CIRCLE_API_KEY: z.string().optional(),
  CIRCLE_ENTITY_SECRET: z.string().optional(),
  CIRCLE_ENTITY_SECRET_CIPHERTEXT: z.string().optional(),
  CIRCLE_WALLET_SET_ID: z.string().optional(),
  ANTHROPIC_API_KEY: z.string().optional(),
  DATABASE_URL: z.string().default("postgresql://sentryn:sentryn@localhost:5432/sentryn"),
  REDIS_URL: z.string().default("redis://localhost:6379"),
  USDC_CONTRACT_ADDRESS: z.string().default("0x3600000000000000000000000000000000000000"),
  AGENT_REGISTRY_ADDRESS: z.string().optional(),
  SERVICE_MARKETPLACE_ADDRESS: z.string().optional(),
  NANOPAYMENT_CHANNEL_ADDRESS: z.string().optional(),
  AGENT_ESCROW_ADDRESS: z.string().optional(),
  CREDIT_LEDGER_ADDRESS: z.string().optional(),
  PRICING_API_URL: z.string().url().default("http://localhost:3101"),
  REPORT_GENERATOR_URL: z.string().url().default("http://localhost:3102"),
  STORAGE_API_URL: z.string().url().default("http://localhost:3103")
});

export const env = envSchema.parse(process.env);


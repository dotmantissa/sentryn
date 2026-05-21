import "dotenv/config";
import { z } from "zod";

const envSchema = z.object({
  ARC_RPC_URL: z.string().url().default("https://rpc.testnet.arc.network"),
  ARC_CHAIN_ID: z.coerce.number().default(5042002),
  ARC_EXPLORER_URL: z.string().url().default("https://testnet.arcscan.app"),
  BACKEND_URL: z.string().optional(),
  VERCEL_URL: z.string().optional(),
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
  PRICING_API_URL: z.string().optional(),
  REPORT_GENERATOR_URL: z.string().optional(),
  STORAGE_API_URL: z.string().optional()
});

const parsed = envSchema.parse(process.env);
const derivedBackendUrl =
  parsed.BACKEND_URL ||
  (parsed.VERCEL_URL ? `https://${parsed.VERCEL_URL}` : "http://localhost:4000");

export const env = {
  ...parsed,
  BACKEND_URL: derivedBackendUrl,
  PRICING_API_URL: parsed.PRICING_API_URL || `${derivedBackendUrl}/api/demo/pricing`,
  REPORT_GENERATOR_URL: parsed.REPORT_GENERATOR_URL || `${derivedBackendUrl}/api/demo/report`,
  STORAGE_API_URL: parsed.STORAGE_API_URL || `${derivedBackendUrl}/api/demo/storage`
};

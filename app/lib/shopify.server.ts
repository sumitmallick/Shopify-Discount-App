import "@shopify/shopify-app-remix/adapters/node";
import { LATEST_API_VERSION } from "@shopify/shopify-api";
import { shopifyApp } from "@shopify/shopify-app-remix";
import { config } from "dotenv";
import { resolve } from "node:path";
import { connectToDatabase } from "./mongodb";

// Load .env file explicitly
config({ path: resolve(process.cwd(), ".env") });

const appUrlString = process.env.SHOPIFY_APP_URL || "https://scintillant-gnomic-teodora.ngrok-free.dev";

// Validate the URL format
let appUrl: URL;
try {
  appUrl = new URL(appUrlString);
} catch {
  throw new Error(`Invalid SHOPIFY_APP_URL format: ${appUrlString}. Expected format: https://your-domain.com`);
}

if (!process.env.SHOPIFY_API_KEY) {
  throw new Error("SHOPIFY_API_KEY is required. Make sure .env file exists and contains SHOPIFY_API_KEY");
}

if (!process.env.SHOPIFY_API_SECRET) {
  throw new Error("SHOPIFY_API_SECRET is required. Make sure .env file exists and contains SHOPIFY_API_SECRET");
}

if (!appUrl.hostname || appUrl.hostname === "undefined") {
  throw new Error(`Invalid hostname in SHOPIFY_APP_URL: ${appUrlString}`);
}

const shopify = shopifyApp({
  apiKey: process.env.SHOPIFY_API_KEY,
  apiSecretKey: process.env.SHOPIFY_API_SECRET,
  scopes: process.env.SCOPES?.split(",") || [],
  appUrl: appUrlString, // Provide full URL instead of hostName/hostScheme
  apiVersion: LATEST_API_VERSION,
  isEmbeddedApp: true,
  billing: undefined,
  sessionStorage: {
    async storeSession(session) {
      // Store session in MongoDB
      const db = await connectToDatabase();
      const result = await db.collection("sessions").replaceOne(
        { id: session.id },
        session,
        { upsert: true }
      );
      return result.acknowledged;
    },
    async loadSession(id) {
      const db = await connectToDatabase();
      const session = await db.collection("sessions").findOne({ id });
      return (session as any) || undefined;
    },
    async deleteSession(id) {
      const db = await connectToDatabase();
      const result = await db.collection("sessions").deleteOne({ id });
      return result.acknowledged;
    },
    async deleteSessions(ids) {
      const db = await connectToDatabase();
      const result = await db.collection("sessions").deleteMany({
        id: { $in: ids },
      });
      return result.acknowledged;
    },
    async findSessionsByShop(shop) {
      const db = await connectToDatabase();
      const sessions = await db
        .collection("sessions")
        .find({ shop })
        .toArray();
      return sessions as any[];
    },
  },
});

export default shopify;
export const authenticate = shopify.authenticate;

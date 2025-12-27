// Catch-all route for Shopify App Bridge analytics/telemetry
// These requests are harmless and can be safely ignored
import { json } from "@remix-run/node";
import type { ActionFunctionArgs } from "@remix-run/node";

export async function action({ request }: ActionFunctionArgs) {
  // Silently handle analytics requests
  return json({ success: true }, { status: 200 });
}

export async function loader() {
  // Silently handle analytics requests
  return json({ success: true }, { status: 200 });
}


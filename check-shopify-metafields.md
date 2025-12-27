# How to Check Shopify Metafields (Discount Rules)

Since discount rules are stored in **Shopify Metafields** (not MongoDB), here's how to view them:

## Option 1: Via Shopify Admin UI

1. Go to your Shopify Admin
2. Navigate to **Settings** → **Custom data**
3. Look for **"Volume Discount Rules"** metafield
4. Click to view the JSON value

## Option 2: Via GraphQL Query

You can query the metafields using Shopify's GraphQL API:

```graphql
query {
  shop {
    metafield(namespace: "volume_discount", key: "rules") {
      id
      namespace
      key
      value
      type
    }
  }
}
```

## Option 3: Via App Code

The app reads metafields in:
- **Function:** `extensions/volume-discount/src/run.graphql`
- **Admin UI:** `app/lib/metafields.ts` → `getVolumeDiscountRules()`

## Expected Data Structure

If discount rules are configured, you should see:

```json
{
  "products": [
    "gid://shopify/Product/123",
    "gid://shopify/Product/456"
  ],
  "minQty": 2,
  "percentOff": 10
}
```

## Current Status

Based on MongoDB inspection:
- ✅ MongoDB is running
- ✅ Database `shopify_volume_discount` exists
- ⚠️  No sessions found (app may not be installed/authenticated yet)
- ℹ️  Discount rules are in Shopify Metafields, not MongoDB


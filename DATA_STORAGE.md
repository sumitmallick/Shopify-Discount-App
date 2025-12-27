# 📊 Data Storage Guide

## Where Data is Stored

### ❌ **NOT in MongoDB**
MongoDB is **only** used for **session storage** (OAuth sessions for Shopify authentication).

**MongoDB Collections:**
- `sessions` - Stores Shopify OAuth session data
  - Database: `shopify_volume_discount`
  - Collection: `sessions`
  - Purpose: Authentication sessions only

### ✅ **Discount Rules: Stored in Shopify Metafields**

Discount configuration is stored in **Shopify's Metafields**, not MongoDB.

**Storage Details:**
- **Namespace:** `volume_discount`
- **Key:** `rules`
- **Type:** JSON
- **Owner:** Shop (stored on the shop object)
- **Database:** Shopify's cloud database (not your MongoDB)

**Data Structure:**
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

## How It Works

### 1. **Saving Discount Rules**
When you click "Save Configuration" in the admin UI:

```
Admin UI (app.configure.tsx)
    ↓
saveVolumeDiscountRules() in metafields.ts
    ↓
Shopify GraphQL API: metafieldsSet mutation
    ↓
Stored in Shopify Metafields (cloud database)
```

**Code Location:** `app/lib/metafields.ts` → `saveVolumeDiscountRules()`

### 2. **Reading Discount Rules**
The discount function and widget read from metafields:

```
Shopify Discount Function
    ↓
GraphQL Query (run.graphql)
    ↓
Reads from shop.metafield(namespace: "volume_discount", key: "rules")
    ↓
Applies discount based on configuration
```

**Code Location:** 
- Function: `extensions/volume-discount/src/run.graphql`
- Widget: `extensions/theme-app-extension/blocks/volume-discount-widget.liquid`

### 3. **Session Storage (MongoDB)**
Only used for authentication:

```
Shopify OAuth Flow
    ↓
Session created
    ↓
Stored in MongoDB: db.collection("sessions")
    ↓
Used for subsequent API calls
```

**Code Location:** `app/lib/shopify.server.ts` → `sessionStorage` object

## Why Metafields Instead of MongoDB?

✅ **Built into Shopify** - No external database needed  
✅ **Accessible everywhere** - Admin, storefront, functions can all read it  
✅ **Persistent** - Survives app uninstalls/reinstalls  
✅ **Fast** - Shopify's infrastructure is optimized  
✅ **Secure** - Managed by Shopify's security  

## How to View Stored Data

### View Discount Rules (Metafields):

**Option 1: Via Shopify Admin API**
```graphql
query {
  shop {
    metafield(namespace: "volume_discount", key: "rules") {
      id
      value
    }
  }
}
```

**Option 2: Via Shopify Admin UI**
1. Go to Settings → Custom data
2. Find "Volume Discount Rules" metafield
3. View the JSON value

### View Sessions (MongoDB):

**Using MongoDB Shell:**
```bash
mongosh shopify_volume_discount
db.sessions.find().pretty()
```

**Using MongoDB Compass:**
- Connect to: `mongodb://localhost:27017`
- Database: `shopify_volume_discount`
- Collection: `sessions`

## Summary

| Data Type | Storage Location | Purpose |
|-----------|----------------|---------|
| **Discount Rules** | Shopify Metafields | Product selection, discount percentage |
| **OAuth Sessions** | MongoDB (`sessions` collection) | Authentication tokens |
| **Discount Application** | Shopify Functions | Automatic discount logic (runs on cart) |

**Important:** There are **no traditional "coupons"** - this app uses **automatic discounts** via Shopify Functions. The discount is applied automatically when conditions are met (2+ units of configured products).


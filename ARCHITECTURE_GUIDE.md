# 🏗️ Volume Discount App - Architecture Guide

## Overview in Simple Terms

Think of this app like a restaurant with an automated discount system:
- **Admin Panel** = The manager's office where they set up "Buy 2, get 10% off" deals
- **Menu Board** = The widget on product pages showing the deal
- **Cash Register** = The function that automatically applies discounts at checkout

---

## 🎯 The Three Main Parts

### 1️⃣ **Admin Interface** (The Control Panel)
**Location**: `app/routes/app.configure.tsx`

**What it does:**
- Shows a simple form where store owners can:
  - Select which products get the discount
  - Set the discount percentage (1-80%)
  - Save the configuration

**How it works:**
```
Store Owner Opens App
    ↓
Sees list of products
    ↓
Selects "T-Shirt" and "Jeans"
    ↓
Sets discount to 10%
    ↓
Clicks "Save"
    ↓
Configuration stored in database
```

**Technical Detail:**
- Uses Shopify Polaris components for the UI
- Fetches products using GraphQL
- Saves configuration to Shopify metafields

---

### 2️⃣ **Storage System** (The Database)
**Location**: `app/lib/metafields.ts`

**What it does:**
- Stores the discount rules in Shopify's database
- Both the widget AND the discount function read from here

**Storage Format:**
```json
{
  "products": ["gid://shopify/Product/123", "gid://shopify/Product/456"],
  "minQty": 2,
  "percentOff": 10
}
```

**Storage Location:**
- Namespace: `volume_discount`
- Key: `rules`
- Stored on: `shop` object (available globally)

**Why metafields?**
- ✅ Built into Shopify
- ✅ Accessible everywhere (admin, storefront, functions)
- ✅ No need for external database
- ✅ Persists across app sessions

---

### 3️⃣ **Discount Function** (The Automation Engine)
**Location**: `extensions/volume-discount/src/index.ts`

**What it does:**
- Runs automatically every time someone's cart changes
- Checks if they qualify for a discount
- Applies the discount if conditions are met

**The Logic Flow:**
```
Customer adds item to cart
    ↓
Function wakes up automatically
    ↓
Reads the saved configuration
    ↓
Checks: Is this product in the list?
    ↓
Checks: Did they add 2 or more?
    ↓
YES → Apply 10% discount
NO  → Do nothing
```

**Example Scenario:**
```
Configuration says: "T-Shirt gets 10% off when buying 2+"

Cart has:
- 1x T-Shirt → No discount (only 1)
- 2x T-Shirt → 10% discount applied! ✅
- 1x T-Shirt + 1x Jeans → No discount (different products)
- 2x T-Shirt + 2x Jeans → Both get 10% off! ✅
```

**GraphQL Query** (How it gets cart data):
```graphql
query RunInput {
  cart {
    lines {
      id
      quantity
      merchandise {
        product {
          id
        }
      }
    }
  }
  shop {
    metafield(namespace: "volume_discount", key: "rules") {
      value
    }
  }
}
```

---

### 4️⃣ **Theme Widget** (The Visual Display)
**Location**: `extensions/theme-app-extension/blocks/volume-discount-widget.liquid`

**What it does:**
- Shows a message on product pages: "🎉 Buy 2, get 10% off!"
- Only appears on products that have the discount
- Hides on products without discounts

**The Logic:**
```
Customer views product page
    ↓
Widget checks: Is this product in the discount list?
    ↓
YES → Show "Buy 2, get 10% off!"
NO  → Don't show anything
```

**Visual Example:**
```
Product Page for "T-Shirt"
┌─────────────────────────┐
│ Blue Cotton T-Shirt     │
│ $25.00                  │
│                         │
│ ┌─────────────────────┐ │
│ │ 🎉 Buy 2, get 10% off!│ │  ← This is the widget
│ └─────────────────────┘ │
│                         │
│ [Add to Cart]          │
└─────────────────────────┘
```

---

## 🔄 Complete Flow - From Setup to Purchase

### **Phase 1: Setup (One Time)**
```
1. Store Owner logs into Shopify Admin
2. Opens "Volume Discount App"
3. Selects products (T-Shirt, Jeans)
4. Sets discount to 10%
5. Clicks Save

Behind the scenes:
→ Configuration saved to metafield
→ Available to entire system
```

### **Phase 2: Customer Browsing**
```
1. Customer visits online store
2. Goes to T-Shirt product page
3. Sees widget: "Buy 2, get 10% off!"

Behind the scenes:
→ Widget reads metafield
→ Checks if T-Shirt is in discount list
→ Shows message because it matches
```

### **Phase 3: Adding to Cart**
```
1. Customer adds 1 T-Shirt → Cart total: $25
2. Customer adds 2nd T-Shirt → Cart total: $45 (10% off!)

Behind the scenes:
→ Cart updates trigger function
→ Function checks: 2 T-Shirts = qualifies
→ Applies 10% discount automatically
→ Cart shows discount line: "-$5.00"
```

### **Phase 4: Checkout**
```
1. Customer proceeds to checkout
2. Discount is already applied
3. Sees breakdown:
   - 2x T-Shirt: $50.00
   - Volume Discount: -$5.00
   - Total: $45.00
```

---

## 📊 Data Flow Diagram

```
┌─────────────────────────────────────────────────────────┐
│                     ADMIN INTERFACE                      │
│  (Store owner configures products & discount %)          │
└────────────────────┬────────────────────────────────────┘
                     │ Saves configuration
                     ↓
┌─────────────────────────────────────────────────────────┐
│                   SHOPIFY METAFIELDS                     │
│  volume_discount.rules = {products, minQty, percentOff}  │
└──────┬──────────────────────────────────────────┬───────┘
       │                                           │
       │ Reads config                              │ Reads config
       ↓                                           ↓
┌──────────────────┐                    ┌──────────────────┐
│  THEME WIDGET    │                    │ DISCOUNT FUNCTION│
│  (Product Page)  │                    │ (Cart/Checkout)  │
│                  │                    │                  │
│ Shows: "Buy 2,   │                    │ Automatically    │
│ get 10% off!"    │                    │ applies discount │
└──────────────────┘                    └──────────────────┘
```

---

## 🔧 Technical Components

### **Frontend (Admin UI)**
- **Framework**: Remix (React-based)
- **UI Library**: Shopify Polaris
- **Authentication**: Shopify App Bridge
- **API Calls**: Shopify Admin GraphQL API

### **Backend (Function)**
- **Language**: TypeScript
- **Runtime**: WebAssembly (via Javy)
- **Trigger**: Automatic on cart changes
- **Target**: `purchase.discount-lines.run`

### **Storage**
- **Type**: Shopify Metafields
- **Access**: GraphQL API
- **Scope**: Shop-level (global)

### **Theme Extension**
- **Language**: Liquid (Shopify's template language)
- **Type**: App Block
- **Placement**: Product pages (customizable)

---

## 🎓 Key Concepts Explained

### **What are Metafields?**
Think of them as custom fields you can add to Shopify objects:
- Like adding a "notes" field to a product
- Stored in Shopify's database
- Accessible everywhere in your store

### **What is a Shopify Function?**
- A piece of code that runs automatically
- Lives on Shopify's servers (not your app)
- Triggers on specific events (like cart updates)
- Can modify cart, discounts, shipping, etc.

### **What is a Theme App Extension?**
- A widget that merchants can add to their theme
- Shows up in the theme editor
- Can be placed anywhere on product/cart pages
- Uses Liquid template language

### **What is an App Block?**
- A reusable component for themes
- Merchants drag & drop it in theme editor
- Can be customized with settings
- Works with Online Store 2.0 themes

---

## 🛡️ Error Handling & Edge Cases

### **Configuration Missing**
```typescript
if (!configValue) {
  return { discounts: [] }; // No discount applied
}
```

### **Invalid JSON**
```typescript
try {
  configuration = JSON.parse(configValue);
} catch (error) {
  return { discounts: [] }; // Skip broken config
}
```

### **Product Not in List**
```typescript
if (!isConfigured) {
  continue; // Skip this cart line
}
```

### **Quantity Too Low**
```typescript
if (line.quantity < minQty) {
  continue; // Need at least 2
}
```

### **Widget on Wrong Product**
```liquid
{% if show_widget %}
  <!-- Show message -->
{% endif %}
<!-- Otherwise, show nothing -->
```

---

## 🚀 Performance Considerations

### **Function Performance**
- **Runs**: Every cart update
- **Speed**: < 50ms typical
- **Compiled**: To WebAssembly for speed
- **Cached**: Configuration read once per execution

### **Widget Performance**
- **Loads**: With product page
- **Impact**: Minimal (pure Liquid, no JavaScript)
- **Cached**: Metafield data cached by Shopify

### **Admin UI Performance**
- **Loads**: Only when merchant opens app
- **Lazy**: Products loaded on demand
- **Optimized**: GraphQL queries fetch only needed fields

---

## 🔍 Debugging Tips

### **Function Not Working?**
1. Check metafield exists: Admin → Settings → Custom data
2. Verify product IDs match (full GID format)
3. Check function is deployed: `npm run build`
4. Look at function logs: `shopify app logs`

### **Widget Not Showing?**
1. Check theme block is added
2. Verify metafield is accessible
3. Confirm product ID is in configuration
4. Check browser console for errors

### **Discount Not Saving?**
1. Check app permissions (scopes)
2. Verify admin API access
3. Check network tab for GraphQL errors
4. Ensure shop ID is valid

---

## 📝 Summary

**In One Sentence:**
Store owners configure which products get "Buy 2, get X% off" discounts, the configuration is stored in metafields, a widget shows the deal on product pages, and a Shopify Function automatically applies the discount when conditions are met in the cart.

**The Magic:**
No manual work needed! Once configured, everything happens automatically - the widget appears, discounts apply, customers are happy, and sales increase. ✨
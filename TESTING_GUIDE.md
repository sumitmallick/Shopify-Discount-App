# Testing Guide - Volume Discount App

This guide walks you through testing all functionality of the volume discount app to ensure it meets acceptance criteria.

## Prerequisites

Before testing, ensure:
- [ ] MongoDB is running (local or Atlas)
- [ ] Shopify Partner account created
- [ ] Development store created
- [ ] App installed on dev store
- [ ] At least 2 products exist in your dev store
- [ ] Build completed successfully: `npm run build`

## Step 1: Start Development Server

```bash
npm run dev
```

This will:
- Start the Remix dev server
- Prompt you to authenticate with Shopify
- Open your app in the Shopify admin

**Expected Result**: App opens in Shopify Admin without errors.

---

## Step 2: Test Admin Configuration UI

### 2.1 Navigate to Configuration Page

1. In Shopify Admin, go to your app
2. Click on "Configure Discount" (or navigate to `/app/configure`)

**Expected Result**: Configuration page loads showing:
- Product selection dropdown
- Discount percentage input field (1-80%)
- Save button

### 2.2 Load Existing Configuration

**Expected Result**: If configuration exists, it should:
- Show previously selected products
- Display current discount percentage

### 2.3 Select Products

1. Click the "Add Product" dropdown
2. Select at least one product (e.g., "Test Product")
3. Product should appear in "Selected Products" list

**Expected Result**: 
- Selected products appear below dropdown
- Each product has a "Remove" button
- Can select multiple products

### 2.4 Set Discount Percentage

1. Enter a discount percentage (e.g., `10`) in the "Discount Percentage" field
2. Try invalid values:
   - `0` → Should show error
   - `81` → Should show error
   - `-5` → Should show error
   - `abc` → Should show error

**Expected Result**: 
- Valid values (1-80) are accepted
- Invalid values show error message

### 2.5 Save Configuration

1. Select at least one product
2. Enter discount percentage (e.g., `10`)
3. Click "Save Configuration"

**Expected Result**:
- Success banner appears: "Configuration saved successfully!"
- No error messages
- Configuration persists after page refresh

### 2.6 Verify Metafield Storage

**Option A: Using Shopify GraphQL Admin**
1. Go to Shopify Admin → Settings → Custom data
2. Look for metafield: `volume_discount.rules` on Shop
3. Verify it contains your configuration

**Option B: Using GraphQL Query**
```graphql
{
  shop {
    metafield(namespace: "volume_discount", key: "rules") {
      value
    }
  }
}
```

**Expected Result**: Metafield contains JSON like:
```json
{
  "products": ["gid://shopify/Product/123"],
  "minQty": 2,
  "percentOff": 10
}
```

---

## Step 3: Create Automatic Discount

### 3.1 Navigate to Discounts

1. Go to Shopify Admin → Discounts
2. Click "Create discount"
3. Select "Automatic discount"

**Expected Result**: Discount creation page opens

### 3.2 Select Function

1. Look for "Volume discount" function in the function list
2. Select it (or choose "App function" and select your app's function)

**Expected Result**: Function is available and selectable

### 3.3 Configure Discount

1. Give discount a title: "Buy 2 Get 10% Off" (or your percentage)
2. Ensure function is selected
3. Save the discount

**Expected Result**: 
- Discount is created successfully
- Discount appears in discounts list
- Status is "Active"

**Note**: The discount will automatically read configuration from the shop metafield (`volume_discount.rules`).

---

## Step 4: Test Theme Widget on Product Page

### 4.1 Add Widget to Theme

1. Go to Shopify Admin → Online Store → Themes
2. Click "Customize" on your active theme
3. Navigate to a Product page
4. In the Product Information section, click "Add block"
5. Look for "Volume Discount Widget" in the app blocks section
6. Click to add it
7. Save the theme

**Expected Result**: 
- Widget appears in block list
- Can be added to product page
- Saves successfully

### 4.2 Test Widget on Configured Product

1. Visit a product page for a product you configured in Step 2
2. Check if widget appears

**Expected Result**: 
- Widget displays: "🎉 Buy 2, get 10% off!" (or your configured percentage)
- Widget is visible and styled correctly
- Message matches your configuration

### 4.3 Test Widget on Non-Configured Product

1. Visit a product page for a product NOT in your configuration
2. Check if widget appears

**Expected Result**: 
- Widget does NOT appear
- No error messages
- Page loads normally

---

## Step 5: Test Discount Function - Cart Behavior

### 5.1 Test: Add 2+ Units (Discount Should Apply)

1. Go to a configured product's page
2. Add 2 units to cart
3. Go to cart page
4. Check order summary

**Expected Result**:
- Discount appears in order summary
- Discount message: "Buy 2, get 10% off" (or your percentage)
- Discount amount is calculated correctly (e.g., 10% of product price × 2)
- Total reflects the discount

**Verification**:
- Original total: $100.00 (if product is $50 × 2)
- Discount: -$10.00 (10% off)
- Final total: $90.00

### 5.2 Test: Add 1 Unit (No Discount)

1. Clear cart or start fresh
2. Add only 1 unit of configured product
3. Go to cart page
4. Check order summary

**Expected Result**:
- NO discount appears
- No discount message
- Total shows full price

### 5.3 Test: Increase from 1 to 2 Units

1. Start with 1 unit in cart (no discount)
2. Increase quantity to 2
3. Check cart

**Expected Result**:
- Discount appears when quantity reaches 2
- Discount is applied correctly

### 5.4 Test: Decrease from 2 to 1 Unit

1. Start with 2 units in cart (discount applied)
2. Decrease quantity to 1
3. Check cart

**Expected Result**:
- Discount is REMOVED when quantity drops below 2
- Total returns to full price

### 5.5 Test: Multiple Products

1. Add 2 units of configured product A
2. Add 2 units of configured product B (if configured)
3. Check cart

**Expected Result**:
- Discount applies to BOTH products (if both are configured)
- Each product gets the discount independently

### 5.6 Test: Mixed Cart

1. Add 2 units of configured product
2. Add 1 unit of non-configured product
3. Check cart

**Expected Result**:
- Discount applies only to configured product
- Non-configured product shows full price
- Total is correct

### 5.7 Test: Checkout Flow

1. Add 2+ units of configured product
2. Proceed to checkout
3. Verify discount appears

**Expected Result**:
- Discount appears in checkout
- Order summary shows discount
- Final price is correct

---

## Step 6: Test Edge Cases

### 6.1 Empty Configuration

1. Remove all products from configuration
2. Save (should fail validation)
3. Or manually delete metafield
4. Add 2+ units to cart

**Expected Result**: No discount applied (function handles empty config gracefully)

### 6.2 Invalid Configuration

1. Manually edit metafield to invalid JSON
2. Add 2+ units to cart

**Expected Result**: No discount applied (function handles invalid JSON gracefully)

### 6.3 Discount Percentage Edge Cases

Test with different percentages:
- Minimum: `1%` → Should work
- Maximum: `80%` → Should work
- Boundary: `0%` → Should be rejected
- Boundary: `81%` → Should be rejected

### 6.4 Multiple Discounts

1. Create another automatic discount
2. Add 2+ units of configured product
3. Check if both discounts apply

**Expected Result**: Shopify handles multiple discounts according to discount application strategy

---

## Step 7: Verify Functionality Checklist

Use this checklist to ensure all acceptance criteria are met:

### Functional Requirements
- [ ] App installs on dev store without errors
- [ ] Admin can select ≥1 product from dropdown
- [ ] Admin can set discount percentage (1-80%)
- [ ] Clicking "Save" persists to shop metafield (`volume_discount.rules`)
- [ ] Success banner appears after saving
- [ ] Widget appears on PDP for configured products
- [ ] Widget shows correct message: "Buy 2, get X% off"
- [ ] Widget displays correct discount percentage
- [ ] Widget is hidden for non-configured products
- [ ] Widget can be added via Theme Editor
- [ ] Discount applies when cart has 2+ units
- [ ] Discount percentage matches configuration
- [ ] Discount appears in cart/checkout
- [ ] Discount removes when quantity < 2
- [ ] No discount for non-configured products
- [ ] No discount when quantity < 2

### Quality Requirements
- [ ] No console errors in browser
- [ ] No errors in server logs
- [ ] Configuration persists after app restart
- [ ] Function handles empty configuration
- [ ] Function handles invalid JSON gracefully
- [ ] No hard-coded API keys or secrets

---

## Step 8: Test Different Scenarios

### Scenario 1: Single Product, 10% Discount
1. Configure: Product A, 10% discount
2. Add 2 units of Product A → Discount applies ✓
3. Add 1 unit of Product A → No discount ✓
4. Visit Product A PDP → Widget shows ✓
5. Visit Product B PDP → Widget hidden ✓

### Scenario 2: Multiple Products, Different Discounts
**Note**: Current implementation uses single discount percentage for all products. To test multiple:
1. Configure: Product A, Product B, 15% discount
2. Add 2 units of Product A → 15% discount ✓
3. Add 2 units of Product B → 15% discount ✓
4. Both products get same discount percentage

### Scenario 3: Cart Updates
1. Start with empty cart
2. Add 1 unit → No discount
3. Increase to 2 units → Discount appears
4. Increase to 3 units → Discount still applies (for all units)
5. Decrease to 1 unit → Discount removed
6. Increase to 2 units again → Discount reappears

---

## Troubleshooting

### Discount Not Applying

**Check:**
1. Function is deployed: `npm run build`
2. Automatic discount is active in Shopify Admin
3. Cart has 2+ units of configured product
4. Product GID matches exactly in metafield
5. Metafield contains valid JSON
6. Browser console for errors

**Debug Steps:**
```bash
# Check metafield value
# In Shopify GraphQL Admin:
{
  shop {
    metafield(namespace: "volume_discount", key: "rules") {
      value
    }
  }
}

# Verify product GID format matches
# Should be: "gid://shopify/Product/123"
```

### Widget Not Showing

**Check:**
1. Theme is Online Store 2.0
2. Block is added in Theme Editor
3. Product is in configuration
4. Metafield is accessible
5. Liquid template syntax is correct

**Debug Steps:**
- Check browser console for Liquid errors
- Verify metafield is readable: `shop.metafields.volume_discount.rules`
- Check product GID matches configuration

### Configuration Not Saving

**Check:**
1. MongoDB connection is working
2. API scopes include `write_metafields`
3. Shop GID is correct
4. Browser console for errors

**Debug Steps:**
- Check server logs for errors
- Verify MongoDB connection
- Check API permissions in Partner Dashboard

---

## Test Data Setup

### Recommended Test Products

Create these products in your dev store:

1. **Test Product A**
   - Price: $50.00
   - SKU: TEST-A
   - Use for discount testing

2. **Test Product B**
   - Price: $30.00
   - SKU: TEST-B
   - Use for multi-product testing

3. **Test Product C**
   - Price: $20.00
   - SKU: TEST-C
   - Use as non-configured product

### Test Configuration

**Configuration 1: Single Product**
```json
{
  "products": ["gid://shopify/Product/TEST-A-ID"],
  "minQty": 2,
  "percentOff": 10
}
```

**Configuration 2: Multiple Products**
```json
{
  "products": [
    "gid://shopify/Product/TEST-A-ID",
    "gid://shopify/Product/TEST-B-ID"
  ],
  "minQty": 2,
  "percentOff": 15
}
```

---

## Recording Your Test Session

For your screen recording (≤5 minutes), capture:

1. **App Setup** (30 seconds)
   - Show Partner Dashboard
   - Show dev store
   - Show app installation

2. **Architecture** (30 seconds)
   - Explain: Function reads from metafields
   - Explain: Admin UI saves to metafields
   - Explain: Widget reads from metafields

3. **Admin Config** (1 minute)
   - Select products
   - Set discount percentage
   - Save configuration
   - Show success message

4. **PDP Widget** (30 seconds)
   - Show widget on configured product
   - Show widget hidden on non-configured product

5. **Cart Testing** (2 minutes)
   - Add 2 units → Discount appears
   - Show discount in cart
   - Remove to 1 unit → Discount disappears
   - Show no discount

6. **Checkout** (30 seconds)
   - Show discount in checkout
   - Verify final total

---

## Success Criteria

Your app passes testing if:

✅ All functional requirements work as expected
✅ No errors in console or logs
✅ Discount applies correctly
✅ Widget displays correctly
✅ Configuration persists
✅ Edge cases handled gracefully
✅ Build completes without errors

---

## Next Steps After Testing

1. Fix any issues found during testing
2. Rebuild: `npm run build`
3. Retest fixed functionality
4. Prepare screenshots:
   - Partner Dashboard
   - Dev Store Admin
5. Record screen recording (≤5 minutes)
6. Submit via Google Form

Good luck with your testing! 🚀


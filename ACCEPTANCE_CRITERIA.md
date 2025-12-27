# Acceptance Criteria Checklist

Use this checklist to verify all requirements are met before submission.

## Functional Requirements

### ✅ App Installation
- [ ] App installs on dev store without errors
- [ ] No OAuth errors during installation
- [ ] MongoDB connection works
- [ ] Session storage functions correctly

### ✅ Admin Configuration UI
- [ ] Admin can select ≥1 product from dropdown
- [ ] Admin can set discount percentage (1-80%)
- [ ] Clicking "Save" persists configuration to shop metafield (`volume_discount.rules`)
- [ ] Success banner appears after saving
- [ ] Error handling works for invalid inputs

### ✅ Metafields Storage
- [ ] Configuration saved to correct namespace: `volume_discount`
- [ ] Configuration saved to correct key: `rules`
- [ ] Metafield type is JSON
- [ ] Metafield structure matches specification:
  ```json
  {
    "products": ["gid://shopify/Product/123", ...],
    "minQty": 2,
    "percentOff": 10
  }
  ```

### ✅ Product Page Widget (PDP)
- [ ] Widget appears on PDP for configured products
- [ ] Widget shows correct message: "Buy 2, get X% off"
- [ ] Widget displays correct discount percentage
- [ ] Widget is hidden for non-configured products
- [ ] Widget can be added via Theme Editor
- [ ] Widget appears in Product Information section

### ✅ Discount Function
- [ ] Function deploys successfully (`npm run build`)
- [ ] Automatic discount can be created in Shopify Admin
- [ ] Discount applies when cart has 2+ units of configured product
- [ ] Discount percentage matches configuration
- [ ] Discount appears in cart/checkout order summary
- [ ] Discount removes when quantity drops below 2
- [ ] No discount applied for non-configured products
- [ ] No discount applied when quantity < 2

## Quality & Code Requirements

### ✅ Code Quality
- [ ] Function code is small, readable, and well-commented
- [ ] Function handles empty configuration gracefully
- [ ] Function validates input (minQty, percentOff range)
- [ ] Error handling in place for JSON parsing
- [ ] No hard-coded API keys or secrets
- [ ] TypeScript types are correct

### ✅ Documentation
- [ ] README.md includes:
  - [ ] Installation steps
  - [ ] Development commands (`npm run dev`, `npm run build`)
  - [ ] Configuration storage location (metafield namespace/key)
  - [ ] Theme block setup instructions
  - [ ] Limitations/next steps
- [ ] SETUP_GUIDE.md is complete
- [ ] Code comments explain key logic

### ✅ Architecture
- [ ] Uses MERN stack (MongoDB, Express/Remix, React, Node)
- [ ] Uses Shopify's official app templates/CLI
- [ ] Metafields used as specified (no theme hard-coding)
- [ ] Theme block packaged as proper app block
- [ ] Discount function uses unified Discount Function API

## Deliverables

### ✅ Screenshots
- [ ] Partner Dashboard "Stores" page screenshot
- [ ] Dev Store Admin dashboard screenshot

### ✅ Screen Recording (≤5 minutes)
- [ ] App setup explanation
- [ ] Architecture decisions explained
- [ ] Admin config page → save demonstration
- [ ] PDP widget appearing on configured product
- [ ] Cart with 2 units → discount applied
- [ ] Cart with 1 unit → no discount
- [ ] Voice narration (camera on preferred)

### ✅ Test Product
- [ ] At least one product pre-configured for demo
- [ ] Product has discount percentage set
- [ ] Product appears in metafield configuration

## Technical Verification

### Discount Function
```bash
# Verify function builds
npm run build

# Check function extension exists
ls extensions/volume-discount/
```

### Metafields
```graphql
# Verify metafield exists (run in Shopify GraphQL Admin)
{
  shop {
    metafield(namespace: "volume_discount", key: "rules") {
      value
    }
  }
}
```

### Theme Extension
```bash
# Verify theme extension exists
ls extensions/theme-app-extension/blocks/
```

## Common Issues & Solutions

### Discount Not Applying
1. Verify function is deployed: `npm run build`
2. Check automatic discount is active in Shopify Admin
3. Verify cart has 2+ units of configured product
4. Check browser console for errors
5. Verify metafield configuration is correct

### Widget Not Showing
1. Verify theme is Online Store 2.0
2. Check block is added in Theme Editor
3. Ensure product is in configuration
4. Check Liquid template for syntax errors
5. Verify metafield is accessible in Liquid

### Configuration Not Saving
1. Check MongoDB connection
2. Verify API scopes include `write_metafields`
3. Check browser console for errors
4. Verify shop GID is correct

## Submission Checklist

Before submitting, ensure:
- [ ] All functional requirements pass
- [ ] All quality requirements met
- [ ] Screenshots included
- [ ] Screen recording uploaded (≤5 min)
- [ ] README is complete
- [ ] Test product configured
- [ ] Code is clean and commented
- [ ] No hard-coded secrets
- [ ] All acceptance criteria verified

## Notes

- The discount function uses `purchase.discount.run` target (Shopify's unified Discount Function API)
- Configuration is stored in shop metafields, not discount node metafields
- The function reads configuration via GraphQL query at runtime
- Theme widget uses Liquid template with JSON parsing
- Admin UI uses Shopify Polaris components


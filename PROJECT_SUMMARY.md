# Project Summary: Shopify Volume Discount App

## Overview
A complete Shopify app implementing "Buy 2, get X% off" automatic discounts using Shopify Functions, with admin configuration UI and theme app extension widget.

## Architecture Decisions

### Tech Stack (MERN)
- **MongoDB**: Session storage and data persistence
- **Express/Remix**: Backend framework (Remix for Shopify app structure)
- **React**: Frontend UI with Shopify Polaris components
- **Node.js**: Runtime environment

### Key Components

1. **Discount Function** (`extensions/volume-discount/`)
   - Target: `purchase.discount.run` (Shopify's unified Discount Function API)
   - Reads configuration from shop metafields via GraphQL query
   - Applies percentage discount when cart has 2+ units of configured products
   - Note: The unified API uses `purchase.discount.run` target, which operates on cart lines

2. **Admin UI** (`app/routes/app.configure.tsx`)
   - Product selection dropdown
   - Discount percentage input (1-80%)
   - Saves to shop metafields (`volume_discount.rules`)

3. **Theme Extension** (`extensions/theme-app-extension/`)
   - Liquid widget for Product pages
   - Shows "Buy 2, get X% off" message
   - Only displays for configured products

4. **Metafields Storage**
   - Namespace: `volume_discount`
   - Key: `rules`
   - Type: JSON
   - Stores: products (GIDs), minQty (2), percentOff (1-80)

## File Structure

```
shopify-volume-discount-app/
├── app/
│   ├── lib/
│   │   ├── mongodb.ts          # MongoDB connection & session storage
│   │   ├── shopify.server.ts   # Shopify app configuration
│   │   └── metafields.ts       # Metafield read/write utilities
│   ├── routes/
│   │   ├── app.tsx             # Main app layout with Polaris
│   │   ├── app.configure.tsx   # Configuration page
│   │   ├── app._index.tsx       # Redirect to configure
│   │   └── auth.*.tsx          # Authentication routes
│   ├── entry.server.tsx        # Server entry point
│   ├── entry.client.tsx        # Client entry point
│   └── root.tsx                # Root component
├── extensions/
│   ├── volume-discount/        # Discount Function
│   │   ├── src/
│   │   │   ├── index.ts        # Function logic
│   │   │   └── run.graphql     # Input query
│   │   └── shopify.extension.toml
│   └── theme-app-extension/    # Theme widget
│       └── blocks/
│           ├── volume-discount-widget.liquid
│           └── volume-discount-widget.schema.json
├── shopify.app.toml            # App configuration
├── package.json
├── README.md                    # User documentation
├── SETUP_GUIDE.md              # Step-by-step setup
└── PROJECT_SUMMARY.md          # This file
```

## Implementation Details

### Discount Function Logic
1. Reads configuration from shop metafield (`volume_discount.rules`)
2. Iterates through cart lines
3. Matches product IDs against configured products
4. Checks quantity >= 2 (minQty)
5. Applies percentage discount to qualifying lines
6. Returns discount operations

### Admin UI Flow
1. Loads products from Shopify Admin API
2. Loads existing configuration from metafields
3. Allows product selection and percentage input
4. Saves to shop metafield on submit
5. Shows success/error banners

### Theme Widget Logic
1. Reads shop metafield in Liquid template
2. Checks if current product is in configuration
3. Displays message if product is configured and minQty = 2
4. Hides widget for non-configured products

## Configuration Storage

**Location**: Shop metafield
- **Namespace**: `volume_discount`
- **Key**: `rules`
- **Type**: `json`

**Structure**:
```json
{
  "products": ["gid://shopify/Product/123", "gid://shopify/Product/456"],
  "minQty": 2,
  "percentOff": 10
}
```

## Testing Checklist

- [ ] App installs without errors
- [ ] MongoDB connection works
- [ ] Admin UI loads products
- [ ] Configuration saves to metafields
- [ ] Discount function deploys
- [ ] Automatic discount created/updated
- [ ] Widget appears on PDP for configured products
- [ ] Widget hidden for non-configured products
- [ ] Discount applies with 2+ units
- [ ] Discount removes with < 2 units
- [ ] No discount for non-configured products

## Known Limitations

1. **Fixed Minimum Quantity**: Currently hardcoded to 2 (can be made configurable)
2. **Product Limit**: Admin UI shows max 50 products (can add pagination)
3. **Theme Compatibility**: Widget only works with Online Store 2.0 themes
4. **Discount Creation**: May require manual creation in Shopify Admin if API fails
5. **Function Deployment**: Requires `npm run build` before discount works

## Next Steps for Production

1. Add error handling and logging
2. Implement pagination for product selection
3. Add discount preview in admin
4. Support multiple discount tiers
5. Add cart widget implementation
6. Implement analytics/tracking
7. Add unit tests
8. Set up CI/CD pipeline
9. Add monitoring/alerting
10. Optimize MongoDB queries

## Deployment Notes

1. Deploy function: `npm run build`
2. Update environment variables for production
3. Set up production MongoDB
4. Configure production ngrok or hosting
5. Update `shopify.app.toml` with production URLs
6. Test in development store first
7. Submit for Shopify App Review (if public)

## Resources Used

- Shopify Functions API: `purchase.discount.run` target (unified Discount Function API)
- Shopify Metafields API: Shop-level metafields (`volume_discount.rules`)
- Shopify Theme App Extensions: Liquid app blocks
- Remix Framework: File-based routing
- Shopify Polaris: UI components
- MongoDB: Session and data storage

## Important Notes

### Discount Function API
The app uses Shopify's unified Discount Function API with the `purchase.discount.run` target. This is the current standard for automatic discounts in Shopify. The function operates on cart lines and applies discounts based on the configuration stored in shop metafields.

### Metafield Storage
Configuration is stored in shop metafields:
- Namespace: `volume_discount`
- Key: `rules`
- Type: `json`
- Owner: Shop

The discount function reads this configuration via the GraphQL query defined in `run.graphql`.

# Shopify Volume Discount App

A Shopify app that implements "Buy 2, get X% off" volume discounts using Shopify Functions and theme app extensions.

## Features

- 🎯 **Automatic Discounts**: Uses Shopify Functions to apply discounts automatically when conditions are met
- 🛍️ **Product Selection**: Admin can select specific products for volume discounts
- 📊 **Configurable Percentage**: Set discount percentage (1-80%)
- 🎨 **Theme Widget**: Shows discount messaging on product pages
- 💾 **Metafield Storage**: Configuration stored securely in shop metafields

## Quick Start

### Prerequisites

1. **Shopify Partner Account**: Create at https://partners.shopify.com
2. **Development Store**: Create a development store from your Partner Dashboard
3. **Node.js**: Version 18+ recommended
4. **Shopify CLI**: Install globally with `npm install -g @shopify/cli @shopify/theme`

### Installation & Setup

1. **Clone and Install**:
   ```bash
   cd shopify-volume-discount-app
   npm install
   ```

2. **Login to Shopify**:
   ```bash
   shopify auth login
   ```

3. **Connect to your development store**:
   ```bash
   shopify app dev
   ```

4. **Follow the prompts**:
   - Select your development store
   - The app will be installed automatically
   - A tunnel URL will be generated (using ngrok)

### Development Commands

- `npm run dev` - Start development server with Shopify CLI
- `npm run dev:remix` - Start Remix development server only
- `npm run build` - Build the app for production
- `npm run deploy` - Deploy to Shopify

## Configuration Storage

The app stores configuration in shop metafields:

- **Namespace**: `volume_discount`
- **Key**: `rules`
- **Format**: JSON with structure:
  ```json
  {
    "products": ["gid://shopify/Product/123", "gid://shopify/Product/456"],
    "minQty": 2,
    "percentOff": 10
  }
  ```

## How It Works

### 1. Admin Configuration
- Navigate to the app in your Shopify Admin
- Select products for volume discount
- Set discount percentage (1-80%)
- Configuration is saved to shop metafields

### 2. Discount Function
- Shopify Function reads configuration from metafields
- Applies discount when cart contains ≥2 units of configured products
- Uses `purchase.discount-lines.run` target for line-item discounts

### 3. Theme Widget
- Theme app extension displays discount messaging
- Shows on product pages for configured products
- Customizable colors and styling through theme editor

## Adding the Theme Widget

1. **Install the app** on your development store
2. **Go to Online Store > Themes** in your Shopify Admin
3. **Click "Customize"** on your active theme
4. **Navigate to a product page**
5. **Click "Add block"** in the product information section
6. **Select "Volume Discount Widget"** from available app blocks
7. **Customize** colors and text if desired
8. **Save** your changes

## Installation & Setup

### 1. Clone and Install Dependencies

```bash
cd shopify-volume-discount-app
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env` and fill in your values:

```bash
cp .env.example .env
```

Required environment variables:
- `SHOPIFY_API_KEY`: Your app's API key from Partner Dashboard
- `SHOPIFY_API_SECRET`: Your app's API secret
- `SCOPES`: Required scopes (already set in example)
- `SHOPIFY_APP_URL`: Your ngrok URL (e.g., `https://abc123.ngrok.io`)
- `MONGODB_URI`: MongoDB connection string
- `SESSION_SECRET`: Random secret for session encryption

### 3. Update shopify.app.toml

Update the `shopify.app.toml` file with your:
- `client_id`: Your app's API key
- `application_url`: Your ngrok URL
- `dev_store_url`: Your development store URL

### 4. Start MongoDB

If using local MongoDB:
```bash
mongod
```

Or ensure your MongoDB Atlas connection string is correct.

### 5. Run Development Server

```bash
npm run dev
```

This will:
- Start the Remix dev server
- Prompt you to authenticate with Shopify
- Open your app in the Shopify admin

## Project Structure

```
shopify-volume-discount-app/
├── app/
│   ├── lib/
│   │   ├── mongodb.ts          # MongoDB connection
│   │   ├── shopify.server.ts   # Shopify app configuration
│   │   └── metafields.ts       # Metafield read/write utilities
│   ├── routes/
│   │   ├── app.tsx             # Main app layout
│   │   ├── app.configure.tsx   # Configuration page
│   │   └── auth.*.tsx          # Auth routes
│   └── styles/
│       └── app.css
├── extensions/
│   ├── volume-discount/        # Discount Function
│   │   ├── src/
│   │   │   └── index.ts        # Discount logic
│   │   └── shopify.extension.toml
│   └── theme-app-extension/    # Theme widget
│       └── blocks/
│           ├── volume-discount-widget.liquid
│           └── volume-discount-widget.schema.json
├── shopify.app.toml            # App configuration
└── package.json
```

## Configuration Storage

The app stores configuration in shop metafields:
- **Namespace**: `volume_discount`
- **Key**: `rules`
- **Type**: JSON

Example structure:
```json
{
  "products": ["gid://shopify/Product/123", "gid://shopify/Product/456"],
  "minQty": 2,
  "percentOff": 10
}
```

## Using the Theme Widget

1. Go to your Shopify admin → Online Store → Themes
2. Click "Customize" on your theme
3. Navigate to a Product page
4. In the Product Information section, click "Add block"
5. Look for "Volume Discount Widget" in the app blocks
6. Add it to your product page

The widget will automatically:
- Show "Buy 2, get X% off" message for configured products
- Hide for products not in the configuration
- Display the correct discount percentage

## Creating the Automatic Discount

**Important**: After configuring products in the app, you must create the automatic discount:

1. First, build and deploy the discount function:
   ```bash
   npm run build
   ```

2. Go to Shopify Admin → Discounts
3. Click "Create discount"
4. Select "Automatic discount"
5. Choose "Volume discount" function (from your app)
6. The discount will automatically read configuration from shop metafields
7. The discount will apply when customers add 2+ units of configured products

**Note**: The discount function reads configuration from the shop metafield (`volume_discount.rules`) at runtime, so you don't need to configure anything in the discount settings - just select the function.

## Testing

### Test Discount Function:
1. Configure at least one product with a discount percentage
2. Add 2+ units of that product to cart
3. Verify discount appears in cart/checkout
4. Remove items to drop below 2 units
5. Verify discount is removed

### Test Widget:
1. Visit a configured product's PDP
2. Verify widget shows correct message
3. Visit a non-configured product
4. Verify widget doesn't appear

## Limitations & Next Steps

### Current Limitations:
- Fixed minimum quantity of 2 (can be extended)
- Discount applies to all qualifying lines (not just the extra units)
- Widget only works on Online Store 2.0 themes
- Maximum 50 products shown in admin UI (can be paginated)

### Potential Enhancements:
- Support for multiple discount tiers (Buy 3 get 15% off, etc.)
- Cart widget implementation
- Bulk product selection
- Discount preview in admin
- Analytics dashboard

## Troubleshooting

### App won't install:
- Verify API key and secret are correct
- Check that scopes match in Partner Dashboard and `.env`
- Ensure MongoDB is running and accessible

### Discount not applying:
- Verify discount function is deployed: `npm run build`
- Check that products are correctly configured in metafields
- Ensure cart has 2+ units of configured products

### Widget not showing:
- Verify theme supports Online Store 2.0
- Check that block is added in Theme Editor
- Ensure product is in configuration

## Development Commands

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run deploy       # Deploy to Shopify
npm run generate     # Generate new app components
```

## Resources

- [Shopify Functions API](https://shopify.dev/docs/api/functions)
- [Metafields Documentation](https://shopify.dev/docs/apps/custom-data/metafields)
- [Theme App Extensions](https://shopify.dev/docs/apps/online-store/themes)
- [Shopify App Development](https://shopify.dev/docs/apps)

## License

ISC

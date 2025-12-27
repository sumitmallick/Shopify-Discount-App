# Setup Guide for Volume Discount App

## Milestone A: Partner Account & Dev Store Setup

### 1. Create Shopify Partner Account
1. Go to [partners.shopify.com](https://partners.shopify.com)
2. Sign up for a free Partner account
3. Verify your email

### 2. Create Development Store
1. In Partner Dashboard, go to "Stores" → "Add store"
2. Select "Development store"
3. Choose a store name and set it up
4. **Take screenshot** of Partner Dashboard "Stores" page showing your dev store
5. **Take screenshot** of the dev store Admin dashboard

### 3. Create App in Partner Dashboard
1. Go to "Apps" → "Create app"
2. Choose "Create app manually"
3. Fill in app name: "Volume Discount App"
4. Copy the **API Key** and **API Secret**
5. Set app URL (you'll update this after setting up ngrok)
6. Add redirect URLs:
   - `https://YOUR_NGROK_URL/auth/callback`
   - `https://YOUR_NGROK_URL/auth/shopify/callback`
   - `https://YOUR_NGROK_URL/api/auth/callback`

## Milestone B: Local Development Setup

### 1. Install Dependencies
```bash
cd shopify-volume-discount-app
npm install
```

### 2. Set Up MongoDB
**Option A: Local MongoDB**
```bash
# Install MongoDB (macOS)
brew install mongodb-community
brew services start mongodb-community

# Or use Docker
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

**Option B: MongoDB Atlas (Cloud)**
1. Sign up at [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free cluster
3. Get connection string
4. Update `.env` with Atlas connection string

### 3. Set Up ngrok
```bash
# Install ngrok
brew install ngrok
# Or download from ngrok.com

# Start tunnel
ngrok http 3000
```

Copy the HTTPS URL (e.g., `https://abc123.ngrok.io`)

### 4. Configure Environment
1. Copy `.env.example` to `.env`
2. Fill in all values:
   ```
   SHOPIFY_API_KEY=your_api_key_from_partner_dashboard
   SHOPIFY_API_SECRET=your_api_secret_from_partner_dashboard
   SCOPES=write_products,read_products,write_discounts,read_discounts,write_metaobjects,read_metaobjects,write_metafields,read_metafields
   SHOPIFY_APP_URL=https://your-ngrok-url.ngrok.io
   MONGODB_URI=mongodb://localhost:27017/shopify_volume_discount
   SESSION_SECRET=generate-random-secret-here
   ```

3. Update `shopify.app.toml`:
   - Set `client_id` to your API key
   - Set `application_url` to your ngrok URL
   - Set `dev_store_url` to your dev store URL

### 5. Run the App
```bash
npm run dev
```

The CLI will:
- Prompt you to authenticate
- Open your app in Shopify Admin
- Start the development server

## Milestone C: Configure & Test

### 1. Configure Products & Discount
1. In your app's admin UI, go to "Configure Discount"
2. Select one or more products
3. Set discount percentage (1-80%)
4. Click "Save Configuration"

### 2. Create Automatic Discount
**Important**: After saving configuration, you need to create the automatic discount:

1. Go to Shopify Admin → Discounts
2. Click "Create discount"
3. Select "Automatic discount"
4. Choose "Volume discount" function (from your app)
5. The discount will use the configuration from metafields

**Alternative**: The app attempts to create the discount automatically, but if it fails, create it manually and ensure the function is selected.

### 3. Add Theme Widget
1. Go to Online Store → Themes
2. Click "Customize" on your theme
3. Navigate to a Product page
4. In Product Information section, click "Add block"
5. Find "Volume Discount Widget" in app blocks
6. Add it to the page
7. Save

### 4. Test the Discount
1. Visit a configured product's page
2. Verify widget shows: "Buy 2, get X% off"
3. Add 2+ units to cart
4. Go to cart/checkout
5. Verify discount is applied
6. Remove items to drop below 2 units
7. Verify discount is removed

## Troubleshooting

### App Installation Fails
- Check API key/secret are correct
- Verify scopes match in Partner Dashboard
- Ensure MongoDB is running
- Check ngrok URL is accessible

### Discount Not Applying
- Verify function is deployed: `npm run build`
- Check discount is active in Shopify Admin
- Ensure cart has 2+ units of configured products
- Check browser console for errors

### Widget Not Showing
- Verify theme is Online Store 2.0
- Check block is added in Theme Editor
- Ensure product is in configuration
- Check Liquid template for errors

## Deliverables Checklist

- [ ] Partner Dashboard screenshot
- [ ] Dev Store Admin screenshot
- [ ] App installs successfully
- [ ] Admin UI saves configuration
- [ ] Widget appears on PDP
- [ ] Discount applies in cart (2+ units)
- [ ] Discount removes when < 2 units
- [ ] Screen recording (≤5 min)
- [ ] README completed

# Quick Start Guide - Get Your App Running

Follow these steps to configure and run your Shopify app.

## Step 1: Create Shopify App in Partner Dashboard

1. Go to [partners.shopify.com](https://partners.shopify.com)
2. Log in to your Partner account
3. Click "Apps" in the left sidebar
4. Click "Create app" → "Create app manually"
5. Fill in:
   - **App name**: Volume Discount App (or your choice)
   - **App URL**: Leave blank for now (we'll update after ngrok)
   - **Allowed redirection URL(s)**: Leave blank for now
6. Click "Create app"
7. **Copy these values** (you'll need them):
   - **Client ID** (API key) - looks like: `abc123def456...`
   - **Client secret** (API secret) - looks like: `shpat_abc123...`

## Step 2: Set Up ngrok (for Local Development)

### Install ngrok

**macOS:**
```bash
brew install ngrok
```

**Or download from:** https://ngrok.com/download

### Start ngrok tunnel

In a **separate terminal window**, run:
```bash
ngrok http 3000
```

**Copy the HTTPS URL** (e.g., `https://abc123.ngrok.io`)

**Keep this terminal running** - ngrok must stay active while developing.

## Step 3: Create Development Store

1. In Partner Dashboard, go to "Stores"
2. Click "Add store" → "Development store"
3. Fill in store details and create
4. **Copy the store URL** (e.g., `your-store.myshopify.com`)

## Step 4: Update App Configuration in Partner Dashboard

1. Go back to your app in Partner Dashboard
2. Click "App setup" tab
3. Update:
   - **App URL**: Your ngrok URL (e.g., `https://abc123.ngrok.io`)
   - **Allowed redirection URL(s)**: Add these three URLs:
     - `https://abc123.ngrok.io/auth/callback`
     - `https://abc123.ngrok.io/auth/shopify/callback`
     - `https://abc123.ngrok.io/api/auth/callback`
4. Click "Save"

## Step 5: Configure Environment Variables

Create a `.env` file in the project root:

```bash
cd /Users/skumarma/shopify-volume-discount-app
touch .env
```

Add these values to `.env`:

```env
# Shopify App Configuration
SHOPIFY_API_KEY=your_client_id_from_partner_dashboard
SHOPIFY_API_SECRET=your_client_secret_from_partner_dashboard
SCOPES=write_products,read_products,write_discounts,read_discounts,write_metaobjects,read_metaobjects,write_metafields,read_metafields
SHOPIFY_APP_URL=https://your-ngrok-url.ngrok.io

# MongoDB Configuration
MONGODB_URI=mongodb://localhost:27017/shopify_volume_discount
MONGODB_DB_NAME=shopify_volume_discount

# Session Secret (generate a random string)
SESSION_SECRET=your-random-secret-here-make-it-long-and-random
```

**Replace:**
- `your_client_id_from_partner_dashboard` → Your actual Client ID
- `your_client_secret_from_partner_dashboard` → Your actual Client Secret
- `https://your-ngrok-url.ngrok.io` → Your actual ngrok URL
- `your-random-secret-here-make-it-long-and-random` → Generate a random string (e.g., use `openssl rand -base64 32`)

## Step 6: Update shopify.app.toml

Edit `shopify.app.toml` and replace:

```toml
client_id = "YOUR_CLIENT_ID"  # Replace with your Client ID
application_url = "https://YOUR_APP_URL"  # Replace with your ngrok URL
dev_store_url = "YOUR_DEV_STORE_URL"  # Replace with your dev store URL (e.g., your-store.myshopify.com)
```

Also update the redirect URLs:
```toml
redirect_urls = [
  "https://your-ngrok-url.ngrok.io/auth/callback",
  "https://your-ngrok-url.ngrok.io/auth/shopify/callback",
  "https://your-ngrok-url.ngrok.io/api/auth/callback"
]
```

## Step 7: Start MongoDB

**Option A: Local MongoDB**
```bash
# If using Homebrew
brew services start mongodb-community

# Or start manually
mongod --dbpath /usr/local/var/mongodb
```

**Option B: MongoDB Atlas (Cloud)**
- Sign up at [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
- Create free cluster
- Get connection string
- Update `MONGODB_URI` in `.env`

## Step 8: Run the App

```bash
npm run dev
```

**What happens:**
1. Shopify CLI will prompt you to authenticate
2. It will ask which store to use (select your dev store)
3. App will open in Shopify Admin
4. You'll be redirected to install the app

## Troubleshooting

### "No app with client ID found"
- Verify `client_id` in `shopify.app.toml` matches your Partner Dashboard
- Make sure you're logged into the correct Partner account
- Try: `shopify auth login` to re-authenticate

### "Connection refused" or ngrok errors
- Make sure ngrok is running in a separate terminal
- Verify ngrok URL matches in `.env` and `shopify.app.toml`
- Check that port 3000 is available

### MongoDB connection errors
- Verify MongoDB is running: `mongosh` or check service status
- Check `MONGODB_URI` in `.env` is correct
- For Atlas, verify IP whitelist includes your IP

### App won't install
- Check all redirect URLs match exactly in Partner Dashboard and `shopify.app.toml`
- Verify `SHOPIFY_API_KEY` and `SHOPIFY_API_SECRET` in `.env` are correct
- Check browser console for errors

## Quick Command Reference

```bash
# Generate random session secret
openssl rand -base64 32

# Check MongoDB is running
mongosh

# Start ngrok (in separate terminal)
ngrok http 3000

# Start app
npm run dev

# Build app
npm run build
```

## Next Steps After Setup

Once `npm run dev` works:
1. Follow the `TESTING_GUIDE.md` to test all functionality
2. Configure products and discount in admin UI
3. Create automatic discount
4. Add theme widget
5. Test discount function

Good luck! 🚀


# Fix Applied - App Server Configuration

## Issue
Shopify CLI with `--use-localhost` was not starting the Remix dev server automatically, causing the app to show "Example Domain" placeholder content.

## Solution Applied

### 1. Fixed CSS Import Path
- Changed `~/styles/app.css?url` to `./styles/app.css?url` in `app/root.tsx`

### 2. Fixed Shopify Configuration
- Updated `app/lib/shopify.server.ts` to properly extract hostname from URL
- Added dotenv import to ensure environment variables are loaded
- Added validation for SHOPIFY_API_KEY

### 3. Configured Vite Server
- Set Vite to run on port 3000 with `strictPort: true` in `vite.config.ts`

### 4. Added Manual Remix Dev Script
- Added `dev:remix` script to `package.json` to manually start Remix server

## How to Run the App

### Option 1: Manual Remix Server (Recommended for now)

1. **Start MongoDB** (if not running):
   ```bash
   brew services start mongodb-community
   ```

2. **Start ngrok** (in a separate terminal):
   ```bash
   ngrok http 3000
   ```
   Copy the HTTPS URL (e.g., `https://xxxx.ngrok-free.dev`)

3. **Update configuration** if ngrok URL changed:
   - Update `SHOPIFY_APP_URL` in `.env`
   - Update `application_url` in `shopify.app.toml`
   - Update `redirect_urls` in `shopify.app.toml`

4. **Start Remix server**:
   ```bash
   npm run dev:remix
   ```

5. **Access the app**:
   - Go to your Shopify Admin
   - Navigate to Apps → test-user-app
   - The app should load via ngrok

### Option 2: Use Shopify CLI (when Remix server auto-start is fixed)

```bash
npm run dev -- --use-localhost
```

Note: The dev preview error is a Shopify API issue and can be ignored. The app should still work when accessed directly.

## Current Status

✅ MongoDB is running
✅ Remix server can be started manually on port 3000
✅ ngrok is configured to forward to port 3000
✅ Build process works correctly
✅ Function and theme extension build successfully

## Next Steps

1. Start Remix server manually: `npm run dev:remix`
2. Ensure ngrok is running and forwarding to port 3000
3. Access app in Shopify Admin
4. Configure products and discount percentage
5. Create automatic discount in Shopify Admin
6. Test the discount function

## Troubleshooting

If you see "Invalid appUrl" error:
- Check that `SHOPIFY_APP_URL` in `.env` matches your ngrok URL
- Ensure the URL format is correct: `https://xxxx.ngrok-free.dev` (no trailing slash)

If Remix server won't start:
- Check MongoDB is running: `brew services list | grep mongodb`
- Verify environment variables are set: `cat .env | grep SHOPIFY`

If app shows "Example Domain":
- Ensure Remix server is running: `lsof -i :3000`
- Check ngrok is forwarding correctly: `curl http://localhost:4040/api/tunnels`


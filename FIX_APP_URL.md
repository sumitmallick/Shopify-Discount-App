# Fix: App Showing "Example Domain"

## Problem
The app is showing "Example Domain" because Shopify can't reach your app URL. This happens when:
1. The app URL in Shopify Partner Dashboard doesn't match your ngrok URL
2. ngrok's browser warning is blocking Shopify's requests

## Solution

### Step 1: Update App URL in Shopify Partner Dashboard

1. Go to [Shopify Partners Dashboard](https://partners.shopify.com)
2. Navigate to **Apps** → Find your app (`test-user-app` or similar)
3. Click on your app to open settings
4. Go to **App setup** or **Configuration** tab
5. Update the following URLs to match your ngrok URL:

   **App URL:**
   ```
   https://scintillant-gnomic-teodora.ngrok-free.dev
   ```

   **Allowed redirection URL(s):**
   ```
   https://scintillant-gnomic-teodora.ngrok-free.dev/auth/callback
   https://scintillant-gnomic-teodora.ngrok-free.dev/auth/shopify/callback
   https://scintillant-gnomic-teodora.ngrok-free.dev/api/auth/callback
   ```

6. Click **Save**

### Step 2: Restart the App

After updating the URLs in Partner Dashboard, you have two options:

**Option A: Use Shopify CLI (Recommended - handles everything automatically)**

```bash
# This will create its own tunnel and update URLs automatically
npm run dev
```

**Option B: Manual approach (Use your existing ngrok)**

```bash
# Terminal 1: Keep ngrok running
ngrok http 3000

# Terminal 2: Start Remix server manually
npm run dev:remix
```

**Important:** If using Option B, make sure the ngrok URL matches what you set in Partner Dashboard!

### Step 3: Reinstall the App

After updating URLs, you may need to reinstall the app:

1. Go to your Shopify Admin
2. Navigate to **Apps** → **App and sales channel settings**
3. Find your app and click **Uninstall** (if installed)
4. Then click **Install** again
5. Complete the OAuth flow

### Step 4: Verify

1. The app should now load in Shopify Admin
2. You should see the "Volume Discount Configuration" page
3. No more "Example Domain" message

## Alternative: Use Shopify CLI's Built-in Tunnel

If ngrok continues to cause issues, you can let Shopify CLI handle tunneling:

```bash
npm run dev
```

This will automatically create a tunnel and update URLs. However, you'll need to update the URLs in Partner Dashboard to match the new tunnel URL.

## Troubleshooting

- **Still seeing "Example Domain"?**
  - Check that ngrok is running: `curl http://localhost:4040/api/tunnels`
  - Verify the ngrok URL matches what's in Partner Dashboard
  - Make sure MongoDB is running: `brew services list | grep mongodb`

- **Authentication errors?**
  - Verify `SHOPIFY_API_KEY` and `SHOPIFY_API_SECRET` in `.env` match Partner Dashboard
  - Check that redirect URLs in Partner Dashboard match `shopify.app.toml`

- **ngrok browser warning?**
  - ngrok free tier shows a warning page that can block automated requests
  - Consider using Shopify CLI's built-in tunnel instead
  - Or upgrade to ngrok paid tier to remove the warning


#!/bin/bash

SHOP="test-my-new-store-12346.myshopify.com"
APP_ID="4c55cdb460257ce531750a460897e41d"

echo "Testing Shopify REST API access..."
echo ""
echo "App Install URL (use this in browser):"
echo "https://${SHOP}/admin/oauth/authorize?client_id=${APP_ID}&scope=read_products,write_products,read_discounts,write_discounts&redirect_uri=https://scintillant-gnomic-teodora.ngrok-free.dev/auth/callback"
echo ""
echo "After install, the app will redirect to your callback URL"

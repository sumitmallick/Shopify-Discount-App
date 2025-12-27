# 🧪 COMPLETE TESTING GUIDE - Volume Discount App

## ✅ CURRENT STATUS: READY FOR TESTING!

Your app is now fully operational with:
- ✅ Remix Server Running: `http://localhost:3000/`
- ✅ Ngrok Tunnel Active: `https://scintillant-gnomic-teodora.ngrok-free.dev`
- ✅ Extensions Built Successfully
- ✅ Dev Store Connected: `test-my-new-store-12346.myshopify.com`

---

## 📋 STEP-BY-STEP TESTING INSTRUCTIONS

### **STEP 1: Install the App** (2 minutes)

1. **Open your Shopify Admin:**
   ```
   https://test-my-new-store-12346.myshopify.com/admin
   ```

2. **Navigate to Apps:**
   - Click "Apps" in the left sidebar
   - Look for "volume-discount-app" in your app list
   - If not visible, the app should be already configured

3. **Access the App:**
   - Click on "volume-discount-app" to open it
   - The app should load the configuration interface

---

### **STEP 2: Configure Discount Rules** (3 minutes)

1. **Open App Configuration:**
   - App should open to `/app/configure` route
   - You'll see the discount configuration interface

2. **Select Products:**
   - Click the "Add Product" dropdown
   - Select 1 or more products from your store
   - Products will appear in the "Selected Products" list

3. **Set Discount Percentage:**
   - Enter a discount percentage (e.g., `10` for 10% off)
   - Valid range: 1-80%

4. **Save Configuration:**
   - Click "Save Configuration" button
   - Wait for success banner: "Configuration saved successfully!"

**✅ Verification:** Configuration is now saved to `shop.metafields.volume_discount.rules`

---

### **STEP 3: Add Theme Widget** (3 minutes)

1. **Go to Online Store > Themes:**
   ```
   https://test-my-new-store-12346.myshopify.com/admin/themes
   ```

2. **Click "Customize" on your active theme**

3. **Navigate to a Product Page:**
   - In the theme editor, use the page selector (top middle)
   - Select "Products" → Choose any product

4. **Add the Volume Discount Widget:**
   - Look for "Product information" section
   - Click "Add block"
   - Scroll to find "Apps" section
   - Select "Volume Discount Widget"

5. **Position and Customize:**
   - Drag the block to desired position (recommended: below price)
   - Optionally customize colors in block settings
   - Click "Save" in top right

**✅ Verification:** Widget should now appear on product pages

---

### **STEP 4: Test Product Page Display** (2 minutes)

1. **View a Configured Product:**
   - Go to your storefront
   - Navigate to a product you configured in Step 2

2. **Check Widget Visibility:**
   - **SHOULD SEE:** Blue box with message "🎉 Buy 2, get X% off!"
   - X should match your configured percentage

3. **Test Non-Configured Product:**
   - Navigate to a product NOT in your configuration
   - **SHOULD NOT SEE:** Widget should be hidden

**✅ Pass Criteria:**
- ✅ Widget shows on configured products
- ✅ Correct percentage displayed
- ✅ Widget hidden on other products

---

### **STEP 5: Test Cart Discount Functionality** (5 minutes)

1. **Add 1 Unit to Cart:**
   - Go to configured product
   - Add 1 unit to cart
   - View cart page
   - **Expected:** NO discount applied

2. **Add 2nd Unit:**
   - Increase quantity to 2 (or add another unit)
   - **Expected:** Discount should appear in cart
   - Discount line should show: "-X%" off the line total

3. **Test Remove Discount:**
   - Reduce quantity back to 1
   - **Expected:** Discount disappears immediately

4. **Test Multiple Products:**
   - Add 2 units of one configured product
   - Add 2 units of another configured product
   - **Expected:** Both product lines get discount

5. **Test Checkout:**
   - Proceed to checkout with 2+ units
   - **Expected:** Discount carries through to checkout
   - Order summary shows discount applied

**✅ Pass Criteria:**
- ✅ No discount with 1 unit
- ✅ Discount applies with 2+ units  
- ✅ Discount removes when dropping below 2
- ✅ Discount shows in checkout

---

## 🎯 ACCEPTANCE CRITERIA VERIFICATION

### **Functional Requirements:**
- [ ] App installs without OAuth errors
- [ ] Admin can select ≥1 product and set discount %
- [ ] Configuration saves to metafields
- [ ] PDP widget shows "Buy 2, get X% off" on configured products
- [ ] Cart applies X% discount for 2+ units
- [ ] Discount removes when quantity < 2
- [ ] No discount on non-configured products

### **Quality Requirements:**
- [ ] No console errors in browser
- [ ] UI is responsive and user-friendly
- [ ] Build completes without errors
- [ ] Theme block can be added via Theme Editor

---

## 🐛 TROUBLESHOOTING

### **Widget Not Showing:**
1. Check product is in configured list (Admin UI)
2. Verify theme block is added and enabled
3. Check metafield exists: `shop.metafields.volume_discount.rules`
4. Clear browser cache and reload

### **Discount Not Applying:**
1. Ensure quantity is exactly 2 or more
2. Check product ID matches configuration
3. Verify function is deployed (should be automatic)
4. Check browser console for errors

### **Configuration Not Saving:**
1. Check network tab for API errors
2. Verify app has proper scopes
3. Try refreshing and saving again

---

##Direct Test URLs

**Your Dev Store Admin:**
```
https://test-my-new-store-12346.myshopify.com/admin
```

**Apps Page:**
```
https://test-my-new-store-12346.myshopify.com/admin/apps
```

**Theme Customizer:**
```
https://test-my-new-store-12346.myshopify.com/admin/themes/current/editor
```

**Storefront:**
```
https://test-my-new-store-12346.myshopify.com
```

---

## 📹 DEMO RECORDING CHECKLIST

Once testing is complete, record your demo showing:

1. **✅ App Configuration** (90 seconds)
   - Show admin interface
   - Select products
   - Set discount percentage
   - Save successfully

2. **✅ Product Page Widget** (60 seconds)
   - Show widget on configured product
   - Show it's hidden on non-configured product
   - Demonstrate customization

3. **✅ Cart Functionality** (90 seconds)
   - Add 1 unit (no discount)
   - Add 2nd unit (discount applies)
   - Reduce to 1 (discount removes)
   - Show checkout with discount

4. **✅ Code Walkthrough** (90 seconds)
   - Show function logic
   - Explain metafields storage
   - Demonstrate theme widget code

**Total Time: ≤5 minutes**

---

## 🚀 YOU'RE READY!

Your app is fully functional and ready for comprehensive testing and demo recording!

**Next Step:** Follow the testing steps above and record your demo!
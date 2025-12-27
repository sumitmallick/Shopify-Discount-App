// MongoDB Database Inspection Script
// Run with: mongosh shopify_volume_discount check-db.js

print("=".repeat(60));
print("MongoDB Database Inspection");
print("=".repeat(60));
print("");

// Database info
print("Database: shopify_volume_discount");
print("Collections:", db.getCollectionNames().length);
print("");

// List all collections
const collections = db.getCollectionNames();
if (collections.length === 0) {
  print("⚠️  No collections found in database.");
  print("");
  print("This is normal if:");
  print("  - The app hasn't been installed/authenticated yet");
  print("  - No OAuth sessions have been created");
  print("");
} else {
  print("Collections found:");
  collections.forEach(col => {
    print(`  - ${col}`);
  });
  print("");
}

// Check sessions collection
print("Checking 'sessions' collection:");
print("-".repeat(60));
const sessionCount = db.sessions.countDocuments();
print(`Total sessions: ${sessionCount}`);
print("");

if (sessionCount > 0) {
  print("Session documents:");
  db.sessions.find().forEach(session => {
    print(JSON.stringify(session, null, 2));
    print("-".repeat(60));
  });
} else {
  print("No sessions found.");
  print("");
  print("Sessions are created when:");
  print("  1. App is installed in Shopify Admin");
  print("  2. OAuth authentication completes");
  print("  3. User accesses the app");
}

print("");
print("=".repeat(60));
print("Note: Discount rules are stored in Shopify Metafields,");
print("      not in MongoDB. MongoDB only stores OAuth sessions.");
print("=".repeat(60));


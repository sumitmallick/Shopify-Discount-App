import type { AdminApiContext } from "@shopify/shopify-app-remix";

const METAFIELD_NAMESPACE = "volume_discount";
const METAFIELD_KEY = "rules";

export interface VolumeDiscountRule {
  products: string[]; // Product GIDs
  minQty: number;
  percentOff: number;
}

export async function getVolumeDiscountRules(
  admin: AdminApiContext
): Promise<VolumeDiscountRule | null> {
  try {
    const response = await admin.graphql(`
      query getShopMetafield {
        shop {
          metafield(namespace: "${METAFIELD_NAMESPACE}", key: "${METAFIELD_KEY}") {
            id
            value
          }
        }
      }
    `);

    const data = await response.json();
    const metafield = data.data?.shop?.metafield;

    if (!metafield?.value) {
      return null;
    }

    return JSON.parse(metafield.value);
  } catch (error) {
    console.error("Error fetching volume discount rules:", error);
    return null;
  }
}

export async function saveVolumeDiscountRules(
  admin: AdminApiContext,
  rules: VolumeDiscountRule
): Promise<boolean> {
  try {
    // First, check if metafield definition exists (create if needed, ignore errors if already exists)
    await admin.graphql(`
      mutation createMetafieldDefinition {
        metafieldDefinitionCreate(definition: {
          name: "Volume Discount Rules"
          namespace: "${METAFIELD_NAMESPACE}"
          key: "${METAFIELD_KEY}"
          type: "json"
          ownerType: SHOP
        }) {
          metafieldDefinition {
            id
          }
          userErrors {
            field
            message
          }
        }
      }
    `);

    // Get shop GID first
    const shopQuery = await admin.graphql(`
      query getShop {
        shop {
          id
        }
      }
    `);
    
    const shopData = await shopQuery.json();
    const shopId = shopData.data?.shop?.id;
    
    if (!shopId) {
      console.error("Could not get shop ID");
      return false;
    }

    // Now save the metafield value to shop
    const shopMetafieldResponse = await admin.graphql(`
      mutation updateShopMetafield($metafield: MetafieldInput!) {
        metafieldsSet(metafields: [$metafield]) {
          metafields {
            id
            value
          }
          userErrors {
            field
            message
          }
        }
      }
    `, {
      variables: {
        metafield: {
          namespace: METAFIELD_NAMESPACE,
          key: METAFIELD_KEY,
          type: "json",
          value: JSON.stringify(rules),
          ownerId: shopId,
        },
      },
    });

    const shopMetafieldData = await shopMetafieldResponse.json();
    const shopErrors = shopMetafieldData.data?.metafieldsSet?.userErrors || [];

    if (shopErrors.length > 0) {
      console.error("Error saving shop metafield:", shopErrors);
      return false;
    }

    // Create or update automatic discount with function
    // First, check if discount already exists
    const discountQuery = await admin.graphql(`
      query getDiscounts {
        codeDiscountNodes(first: 10) {
          edges {
            node {
              id
              codeDiscount {
                ... on DiscountCodeApp {
                  title
                  functionId
                }
                ... on DiscountCodeBasic {
                  title
                }
                ... on DiscountCodeBxgy {
                  title
                }
                ... on DiscountCodeFreeShipping {
                  title
                }
              }
            }
          }
        }
        automaticDiscountNodes(first: 10) {
          edges {
            node {
              id
              automaticDiscount {
                ... on DiscountAutomaticApp {
                  title
                  functionId
                }
              }
            }
          }
        }
      }
    `);

    // Note: Automatic discount creation via API requires the function to be deployed first
    // The merchant will need to manually create the discount in Shopify Admin
    // and select the "volume-discount" function, then the function will read
    // the configuration from the shop metafield via the GraphQL query

    return true;
  } catch (error) {
    console.error("Error saving volume discount rules:", error);
    return false;
  }
}

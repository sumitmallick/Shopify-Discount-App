import React, { useState } from "react";
import {
  json,
  type LoaderFunctionArgs,
  type ActionFunctionArgs,
} from "@remix-run/node";
import { useLoaderData, useActionData, Form } from "@remix-run/react";
import {
  Page,
  Layout,
  Text,
  Card,
  Button,
  BlockStack,
  InlineStack,
  TextField,
  Select,
  Banner,
} from "@shopify/polaris";
import { authenticate } from "../lib/shopify.server";
import {
  getVolumeDiscountRules,
  saveVolumeDiscountRules,
  type VolumeDiscountRule,
} from "../lib/metafields";

export const loader = async ({ request }: LoaderFunctionArgs) => {
  const { admin } = await authenticate.admin(request);

  // Fetch products for selection
  const productsResponse = await admin.graphql(`
    query getProducts {
      products(first: 50) {
        edges {
          node {
            id
            title
          }
        }
      }
    }
  `);

  const productsData = await productsResponse.json();
  const products = productsData.data?.products?.edges || [];

  // Get current rules
  const rules = await getVolumeDiscountRules(admin);

  return json({
    products: products.map((p: any) => p.node),
    rules,
  });
};

export const action = async ({ request }: ActionFunctionArgs) => {
  const { admin } = await authenticate.admin(request);
  const formData = await request.formData();

  const productIds = formData.getAll("products") as string[];
  const percentOff = Number.parseFloat(formData.get("percentOff") as string);

  if (!productIds.length || !percentOff) {
    return json(
      {
        error:
          "Please select at least one product and set discount percentage",
      },
      { status: 400 }
    );
  }

  if (percentOff < 1 || percentOff > 80) {
    return json(
      {
        error: "Discount percentage must be between 1% and 80%",
      },
      { status: 400 }
    );
  }

  const rules: VolumeDiscountRule = {
    products: productIds,
    minQty: 2,
    percentOff,
  };

  const success = await saveVolumeDiscountRules(admin, rules);

  if (!success) {
    return json({ error: "Failed to save configuration" }, { status: 500 });
  }

  return json({ success: true });
};

export default function Configure() {
  const { products, rules } = useLoaderData<typeof loader>();
  const actionData = useActionData<typeof action>();
  const [selectedProducts, setSelectedProducts] = useState<string[]>(
    rules?.products || []
  );
  const [percentOff, setPercentOff] = useState<string>(
    rules?.percentOff?.toString() || "10"
  );
  const [newProductId, setNewProductId] = useState<string>("");

  const productOptions = [
    { label: "Select a product...", value: "" },
    ...products
      .filter((p: any) => !selectedProducts.includes(p.id))
      .map((p: any) => ({
        label: p.title,
        value: p.id,
      })),
  ];

  return (
    <Page>
      <Layout>
        <Layout.Section>
          {actionData?.success && (
            <Banner status="success" onDismiss={() => {}}>
              Configuration saved successfully!
            </Banner>
          )}
          {actionData?.error && (
            <Banner status="critical" onDismiss={() => {}}>
              {actionData.error}
            </Banner>
          )}
          <Card>
            <BlockStack gap="400">
              <Text variant="headingMd" as="h2">
                Volume Discount Configuration
              </Text>
              <Text as="p">
                Configure "Buy 2, get X% off" discount rules. Select products
                and set the discount percentage.
              </Text>

              <Form method="post">
                <BlockStack gap="400">
                  <Select
                    label="Add Product"
                    options={productOptions}
                    value={newProductId}
                    onChange={(value) => {
                      setNewProductId(value);
                      if (value && !selectedProducts.includes(value)) {
                        setSelectedProducts([...selectedProducts, value]);
                        setNewProductId("");
                      }
                    }}
                  />

                  {selectedProducts.length > 0 && (
                    <BlockStack gap="200">
                      <Text as="p" variant="bodyMd">
                        Selected Products:
                      </Text>
                      {selectedProducts.map((productId) => {
                        const product = products.find(
                          (p: any) => p.id === productId
                        );
                        return (
                          <InlineStack key={productId} gap="200">
                            <Text as="span">{product?.title || productId}</Text>
                            <Button
                              size="slim"
                              onClick={() => {
                                setSelectedProducts(
                                  selectedProducts.filter(
                                    (id) => id !== productId
                                  )
                                );
                              }}
                            >
                              Remove
                            </Button>
                          </InlineStack>
                        );
                      })}
                    </BlockStack>
                  )}

                  {selectedProducts.map((productId) => (
                    <input
                      key={productId}
                      type="hidden"
                      name="products"
                      value={productId}
                    />
                  ))}

                  <TextField
                    label="Discount Percentage"
                    type="number"
                    value={percentOff}
                    onChange={setPercentOff}
                    suffix="%"
                    min={1}
                    max={80}
                    name="percentOff"
                    autoComplete="off"
                  />

                  <Button submit variant="primary">
                    Save Configuration
                  </Button>
                </BlockStack>
              </Form>
            </BlockStack>
          </Card>
        </Layout.Section>
      </Layout>
    </Page>
  );
}

// Types for Shopify Functions discount API
enum DiscountApplicationStrategy {
  First = "FIRST",
  Maximum = "MAXIMUM"
}

type DiscountValue = {
  percentage?: {
    value: string;
  };
  fixedAmount?: {
    amount: string;
  };
};

type FunctionResult = {
  discountApplicationStrategy: DiscountApplicationStrategy;
  discounts: Array<{
    message?: string;
    targets: Array<{
      cartLine?: {
        id: string;
      };
    }>;
    value: DiscountValue;
  }>;
};

type Configuration = {
  products: string[];
  minQty: number;
  percentOff: number;
};

type Input = {
  cart: {
    lines: Array<{
      id: string;
      quantity: number;
      merchandise: {
        __typename: string;
        id?: string;
        product?: {
          id?: string;
        };
      };
    }>;
  };
  shop?: {
    metafield?: {
      value?: string;
    };
  };
  discountNode?: {
    metafield?: {
      value?: string;
    };
  };
};

export function run(input: Input): FunctionResult {
  // Try to read configuration from shop metafield first, then discount node metafield
  const configValue = input.shop?.metafield?.value || input.discountNode?.metafield?.value;
  
  if (!configValue) {
    return {
      discountApplicationStrategy: DiscountApplicationStrategy.First,
      discounts: [],
    };
  }

  let configuration: Configuration;
  try {
    configuration = JSON.parse(configValue);
  } catch (error) {
    // Invalid JSON configuration
    return {
      discountApplicationStrategy: DiscountApplicationStrategy.First,
      discounts: [],
    };
  }

  if (!configuration || !configuration.products || configuration.products.length === 0) {
    return {
      discountApplicationStrategy: DiscountApplicationStrategy.First,
      discounts: [],
    };
  }

  const { products, minQty, percentOff } = configuration;
  
  // Validate configuration values
  if (!minQty || minQty < 2 || !percentOff || percentOff < 1 || percentOff > 80) {
    return {
      discountApplicationStrategy: DiscountApplicationStrategy.First,
      discounts: [],
    };
  }
  const qualifyingLines: Array<{ id: string }> = [];

  // Find cart lines that match configured products and meet minimum quantity
  for (const line of input.cart.lines) {
    if (line.merchandise.__typename !== "ProductVariant") {
      continue;
    }

    const productId = line.merchandise.product?.id;
    if (!productId) {
      continue;
    }

    // Extract product ID from GID (format: gid://shopify/Product/123)
    const productIdStr = productId.toString();

    // Check if this product is in the configured list (compare full GIDs)
    const isConfigured = products.some((configuredProductGid: string) => {
      return configuredProductGid === productIdStr;
    });

    if (isConfigured && line.quantity >= minQty) {
      qualifyingLines.push({
        id: line.id,
      });
    }
  }

  if (qualifyingLines.length === 0) {
    return {
      discountApplicationStrategy: DiscountApplicationStrategy.First,
      discounts: [],
    };
  }

  // Apply percentage discount to qualifying lines
  const discounts = [
    {
      message: `Buy ${minQty}, get ${percentOff}% off`,
      targets: qualifyingLines.map((line) => ({
        cartLine: {
          id: line.id,
        },
      })),
      value: {
        percentage: {
          value: percentOff.toString(),
        },
      } as DiscountValue,
    },
  ];

  return {
    discountApplicationStrategy: DiscountApplicationStrategy.First,
    discounts,
  };
}

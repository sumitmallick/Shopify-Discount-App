/* eslint-disable */
export enum DiscountApplicationStrategy {
  First = "FIRST",
  Maximum = "MAXIMUM"
}

export type DiscountValue = {
  percentage?: {
    value: string;
  };
  fixedAmount?: {
    amount: string;
  };
};

export type FunctionResult = {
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

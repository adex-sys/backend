
export interface RemoveFromCartPayload {
   id: string;
}

export interface CartCheckParams {
   id: string;
}

export interface CartItemResponse {
   furnitureId: string;
   quantity: number;
   inCart: boolean;
}

export interface AddToCartPayload {
   id: string;
   name: string;
   description?: string;
   tag: string;
   category: string;
   images: string[];
   accent: string;
   price: number;
   quantity?: number;
}
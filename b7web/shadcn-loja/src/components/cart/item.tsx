import Image from "next/image";
import type { Cart } from "@/types/cart";
import { CartItemQuantity } from "./quantityItem";

type Props = {
  item: Cart;
};

export const CartItem = ({ item }: Props) => {
  return (
    <div className="m-2 flex items-center justify-between">
      <div className="flex gap-2 items-center">
        <div className="w-30 mr-2 rounded-xl overflow-hidden">
          <Image
            width={300}
            height={300}
            alt={item.product.name}
            src={item.product.image}
            loading="eager"
          />
        </div>
        <div>
          <p>{item.product.name}</p>
          <p>R${item.product.price.toFixed(2)}</p>
        </div>
      </div>

      <CartItemQuantity item={item} />
    </div>
  );
};

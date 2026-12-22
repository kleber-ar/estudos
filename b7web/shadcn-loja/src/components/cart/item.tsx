import Image from "next/image";
import type { Cart } from "@/types/cart";
import { CartItemQuantity } from "./quantityItem";

type Props = {
  item: Cart;
};

export const CartItem = ({ item }: Props) => {
  return (
    <div className=" max-w-80 p-2 mx-auto flex items-center justify-between">
      <div className="w-30 mr-2 rounded-xl overflow-hidden">
        <Image
          width={300}
          height={300}
          alt={item.product.name}
          src={item.product.image}
          loading="eager"
        />
      </div>
      <div className="mr-2">
        <p>{item.product.name}</p>
        <p>R${item.product.price.toFixed(2)}</p>
      </div>

      <CartItemQuantity item={item} />
    </div>
  );
};

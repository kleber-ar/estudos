import { MinusIcon, PlusIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/stores/cart-store";
import type { Cart } from "@/types/cart";

type Props = {
  item: Cart;
};

export const CartItemQuantity = ({ item }: Props) => {
  const { upsertCartItem } = useCartStore((state) => state);

  const handlePlusButton = () => {
    upsertCartItem(item.product, 1);
  };

  const handleMinusButton = () => {
    upsertCartItem(item.product, -1);
  };

  return (
    <div className="mr-4 flex items-center gap-4">
      <Button size="icon-sm" onClick={handlePlusButton}>
        <PlusIcon />
      </Button>
      <div className="font-bold">{item.quantity}</div>
      <Button size="icon-sm" onClick={handleMinusButton}>
        <MinusIcon />
      </Button>
    </div>
  );
};

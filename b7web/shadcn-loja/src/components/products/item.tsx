"use client";

import Image from "next/image";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/stores/cart-store";
import type { Product } from "@/types/product";

type Props = {
  item: Product;
};

export const ProductItem = ({ item }: Props) => {
  const { upsertCartItem } = useCartStore((state) => state);

  const handleAddButton = () => {
    upsertCartItem(item, 1);
    toast("Adicionado ao carrinho", {
      description: `${item.name} — R$ ${item.price.toFixed(2).replace(".", ",")}`,
    });
  };

  return (
    <div>
      <Image
        className=" object-cover w-auto h-32 rounded-md"
        width={300}
        height={300}
        src={item.image}
        alt={item.name}
        loading="eager"
      />

      <div>
        <p>{item.name}</p>
        <p>R${item.price.toFixed(2).replace(".", ",")}</p>
        <Button className="block mx-auto mt-2 w-32" onClick={handleAddButton}>
          Adicionar
        </Button>
      </div>
    </div>
  );
};

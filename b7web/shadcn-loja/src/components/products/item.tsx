import Image from "next/image";
import { Button } from "@/components/ui/button";
import type { Product } from "@/types/product";

type Props = {
  item: Product;
};

export const ProductItem = ({ item }: Props) => {
  return (
    <div>
      <Image
        className=" object-cover w-auto h-32 rounded-md"
        width={300}
        height={300}
        src={item.image}
        alt={item.name}
      />

      <div>
        <p>{item.name}</p>
        <p>R${item.price.toFixed(2)}</p>
        <Button className="block mx-auto mt-2 w-32">Adicionar</Button>
      </div>
    </div>
  );
};

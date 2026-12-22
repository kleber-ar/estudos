import { ProductItem } from "@/components/products/item";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getAllProducts } from "@/services/product";
import type { Product } from "@/types/product";

type Tab = {
  title: string;
  value: string;
  products: Product[];
};

export const ProductsTab = async () => {
  const products = await getAllProducts();

  const tabs: Tab[] = [
    {
      title: "Sushi",
      value: "sushi",
      products: products.filter((item) => item.category === "sushi"),
    },
    {
      title: "Temaki",
      value: "temaki",
      products: products.filter((item) => item.category === "temaki"),
    },
    {
      title: "Combos",
      value: "combo",
      products: products.filter((item) => item.category === "combo"),
    },
    {
      title: "Bebidas",
      value: "bebidas",
      products: products.filter((item) => item.category === "bebidas"),
    },
  ];

  return (
    <Tabs defaultValue="sushi">
      <TabsList className="flex w-full gap-1">
        {tabs.map((item) => (
          <TabsTrigger key={item.value} value={item.value}>
            {item.title}
          </TabsTrigger>
        ))}
      </TabsList>
      {tabs.map((item) => (
        <TabsContent
          className="mx-auto px-2 my-8 gap-5 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6"
          key={item.title}
          value={item.value}
        >
          {item.products.length === 0 && (
            <div className="col-span-full text-nowrap text-center my-10">
              <p className="font-bold text-2xl my-5">Ops!</p>
              <p className="font-bold">Nada aqui...</p>
            </div>
          )}
          {item.products.map((product) => (
            <ProductItem key={product.id} item={product} />
          ))}
        </TabsContent>
      ))}
    </Tabs>
  );
};

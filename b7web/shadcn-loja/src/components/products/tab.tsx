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
      products: [],
    },
    {
      title: "Temaki",
      value: "temaki",
      products: [],
    },
    {
      title: "Combos",
      value: "pack",
      products: [],
    },
    {
      title: "Bebidas",
      value: "beverage",
      products: [],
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
      <TabsContent value="tab1">***</TabsContent>
      <TabsContent value="tab2">...</TabsContent>
    </Tabs>
  );
};

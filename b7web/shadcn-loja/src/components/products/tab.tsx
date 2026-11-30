import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export const ProductsTab = () => {
  return (
    <Tabs defaultValue="tab1">
      <TabsList className="flex w-full gap-1">
        <TabsTrigger value="tab1">1</TabsTrigger>
        <TabsTrigger value="tab2">2</TabsTrigger>
      </TabsList>
      <TabsContent value="tab1">***</TabsContent>
      <TabsContent value="tab2">...</TabsContent>
    </Tabs>
  );
};

import { ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export const SideBar = () => {
  return (
    <Sheet>
      <SheetTrigger>
        <Button>
          <ShoppingCart />
          <p>Carrinho</p>
        </Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Pedidos</SheetTitle>
        </SheetHeader>

        <Separator />

        <Button className="w-50 mx-auto">Finalizar pedido</Button>
      </SheetContent>
    </Sheet>
  );
};

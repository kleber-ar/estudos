"use client";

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
import { useCartStore } from "@/stores/cart-store";

export const SideBar = () => {
  const { cart } = useCartStore((state) => state);

  return (
    <Sheet>
      <SheetTrigger className="relative" render={<Button />}>
        <ShoppingCart />
        <span>Carrinho</span>
        {!!cart.length && (
          <div className="absolute size-3 bg-red-600 rounded-full -right-1 -top-1"></div>
        )}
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

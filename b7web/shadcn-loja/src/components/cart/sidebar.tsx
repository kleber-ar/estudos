"use client";

import { ShoppingCart } from "lucide-react";
import { useState } from "react";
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
import type { Cart } from "@/types/cart";
import { CheckoutDialog } from "../checkout/dialog";
import { CartItem } from "./item";

export const SideBar = () => {
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const { cart } = useCartStore((state) => state);

  let subtotal = 0;
  let item: Cart;
  for (item of cart) {
    subtotal += item.quantity * item.product.price;
  }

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

        <div className="overflow-y-auto">
          {cart.map((item) => (
            <CartItem key={item.product.id} item={item} />
          ))}
        </div>

        <Separator />

        <div className="flex justify-between px-2">
          <span className="font-bold">Subtotal:</span>
          <span className="font-bold">R${subtotal.toFixed(2)}</span>
        </div>

        <Separator />

        <Button
          className="w-50 mx-auto"
          onClick={() => setCheckoutOpen(true)}
          disabled={!cart.length}
        >
          Finalizar pedido
        </Button>

        <CheckoutDialog open={checkoutOpen} onOpenChange={setCheckoutOpen} />
      </SheetContent>
    </Sheet>
  );
};

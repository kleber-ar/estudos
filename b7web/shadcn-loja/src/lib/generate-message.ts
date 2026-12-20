import { useCartStore } from "@/stores/cart-store";
import { useCheckoutStore } from "@/stores/checkout-store";

export const generateMessage = () => {
  const { name, address } = useCheckoutStore((state) => state);
  const { cart } = useCartStore((state) => state);

  const orderProducts = [];
  for (const item of cart) {
    orderProducts.push(`${item.quantity}x ${item.product.name}`);
  }

  return `**Detalhe do pedido
Nome${name}
Endereço: ${address.street}, ${address.number} ${
    address.complement ? `(${address.complement})` : ""
  }
${address.district}, ${address.city}/${address.state}
----------
*** Pedido:***
  ${orderProducts.join("\n")} `;
};

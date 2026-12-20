import Link from "next/link";
import { generateMessage } from "@/lib/generate-message";
import { useCheckoutStore } from "@/stores/checkout-store";
import { Button } from "../ui/button";

export const StepFinish = () => {
  const { name } = useCheckoutStore((state) => state);

  const message = generateMessage();
  const linkZap = `https://wa.me//${process.env.NEXT_PUBLIC_ZAP}?text=${encodeURI(message)}`;

  return (
    <div className="flex flex-col items-center mb-10">
      <p>
        Perfeito <strong>{name}</strong>!
      </p>
      <p>Envie o pedido para o WhatsApp</p>
      <Button className="mt-5">
        <Link target="_blank" href={linkZap}>
          Enviar para WhatsApp
        </Link>
      </Button>
    </div>
  );
};

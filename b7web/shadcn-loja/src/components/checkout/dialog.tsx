import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { CheckoutSteps } from "@/types/checkout-steps";
import { StepAddress } from "./step-address";
import { StepFinish } from "./step-finish";
import { StepUser } from "./step-user";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export const CheckoutDialog = ({ open, onOpenChange }: Props) => {
  const [step, setStep] = useState<CheckoutSteps>("user");

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {step === "user" && "Dados Pessoais"}
            {step === "address" && "Endereço de entregas"}
            {step === "finish" && "Envio para o WhatsApp"}
          </DialogTitle>
        </DialogHeader>

        <div>{step === "user" && <StepUser setStep={setStep} />}</div>
        <div>{step === "address" && <StepAddress setStep={setStep} />}</div>
        <div>{step === "finish" && <StepFinish />}</div>
      </DialogContent>
    </Dialog>
  );
};

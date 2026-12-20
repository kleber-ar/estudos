import { zodResolver } from "@hookform/resolvers/zod";
import type { Dispatch, SetStateAction } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useCheckoutStore } from "@/stores/checkout-store";
import type { CheckoutSteps } from "@/types/checkout-steps";

const formSchema = z.object({
  street: z.string().min(2, "Preencha o endereço"),
  number: z.string().min(1, "Preencha o número"),
  complement: z.string().optional(),
  district: z.string().min(2, "Preencha o bairro"),
  city: z.string().min(2, "Preencha a cidade"),
  state: z.string().min(2, "Preencha o estado"),
});

type FormValues = z.infer<typeof formSchema>;

type Props = {
  setStep: Dispatch<SetStateAction<CheckoutSteps>>;
};

export const StepAddress = ({ setStep }: Props) => {
  const { address, setAddress } = useCheckoutStore((state) => state);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      street: address.street,
      number: address.number,
      complement: address.complement ?? "",
      district: address.district,
      city: address.city,
      state: address.state,
    },
  });

  const onSubmit = (values: FormValues) => {
    setAddress({
      ...values,
      complement: values.complement?.trim() || undefined,
    });
    setStep("finish");
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="space-y-2">
        <label htmlFor="street" className="text-sm font-medium">
          Seu endereço
        </label>
        <Input
          id="street"
          autoFocus
          placeholder="Qual seu endereço?"
          {...register("street")}
        />
        {errors.street && (
          <p className="text-sm text-destructive">{errors.street.message}</p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <label htmlFor="number" className="text-sm font-medium">
            Número
          </label>
          <Input id="number" placeholder="Número" {...register("number")} />
          {errors.number && (
            <p className="text-sm text-destructive">{errors.number.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <label htmlFor="complement" className="text-sm font-medium">
            Complemento
          </label>
          <Input
            id="complement"
            placeholder="Apto, bloco (opcional)"
            {...register("complement")}
          />
          {errors.complement && (
            <p className="text-sm text-destructive">
              {errors.complement.message}
            </p>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="district" className="text-sm font-medium">
          Bairro
        </label>
        <Input id="district" placeholder="Bairro" {...register("district")} />
        {errors.district && (
          <p className="text-sm text-destructive">{errors.district.message}</p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <label htmlFor="city" className="text-sm font-medium">
            Cidade
          </label>
          <Input id="city" placeholder="Cidade" {...register("city")} />
          {errors.city && (
            <p className="text-sm text-destructive">{errors.city.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <label htmlFor="state" className="text-sm font-medium">
            Estado
          </label>
          <Input id="state" placeholder="UF" {...register("state")} />
          {errors.state && (
            <p className="text-sm text-destructive">{errors.state.message}</p>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Button type="button" variant="link" onClick={() => setStep("user")}>
          Voltar
        </Button>
        <Button type="submit">Próximo</Button>
      </div>
    </form>
  );
};

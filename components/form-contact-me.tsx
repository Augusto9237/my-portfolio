"use client";

import { useRef, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { LoaderCircle, Send } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  contactSchema,
  type ContactFormValues,
} from "@/lib/contact-schema";

export function FormContactMe() {
  const [isLoading, setIsLoading] = useState(false);
  const idempotencyRef = useRef<{ payload: string; key: string } | null>(null);

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      message: "",
      website: "",
    },
  });

  async function onSubmit(values: ContactFormValues) {
    setIsLoading(true);

    try {
      const payload = JSON.stringify(values);

      // Reutiliza a chave para retries do mesmo conteúdo, mas cria outra
      // quando o usuário altera os dados ou inicia um novo envio após sucesso.
      if (idempotencyRef.current?.payload !== payload) {
        idempotencyRef.current = {
          payload,
          key: crypto.randomUUID(),
        };
      }

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Idempotency-Key": idempotencyRef.current.key,
        },
        body: payload,
      });

      const result = (await response.json().catch(() => null)) as
        | { message?: string }
        | null;

      if (!response.ok) {
        toast.error(
          result?.message ?? "Não foi possível enviar sua mensagem.",
        );
        return;
      }

      toast.success(result?.message ?? "Mensagem enviada com sucesso.");
      idempotencyRef.current = null;
      form.reset();
    } catch {
      toast.error(
        "Falha de conexão. Verifique sua internet e tente novamente.",
      );
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      className="max-sm:space-y-5 space-y-8"
    >
      {/* Campo invisível usado como honeypot contra envios automatizados. */}
      <div
        className="absolute -left-[10000px] h-px w-px overflow-hidden"
        aria-hidden="true"
      >
        <label htmlFor="website">Não preencha este campo</label>
        <input
          id="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...form.register("website")}
        />
      </div>

      <Controller
        control={form.control}
        name="name"
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel>Nome</FieldLabel>
            <Input
              placeholder="Digite seu nome"
              autoComplete="name"
              maxLength={80}
              {...field}
            />
            <FieldError />
          </Field>
        )}
      />

      <Controller
        control={form.control}
        name="email"
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel>E-mail</FieldLabel>
            <Input
              type="email"
              placeholder="Digite seu e-mail"
              autoComplete="email"
              maxLength={254}
              {...field}
            />
            <FieldError />
          </Field>
        )}
      />

      <Controller
        control={form.control}
        name="phone"
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel>Telefone</FieldLabel>
            <Input
              type="tel"
              placeholder="Digite seu número de telefone"
              autoComplete="tel"
              maxLength={20}
              {...field}
            />
            <FieldError />
          </Field>
        )}
      />

      <Controller
        control={form.control}
        name="message"
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel>Mensagem</FieldLabel>
            <Textarea
              placeholder="Digite sua mensagem"
              maxLength={3000}
              {...field}
            />
            <FieldError />
          </Field>
        )}
      />

      <Button
        type="submit"
        variant={isLoading ? "outline" : "default"}
        disabled={isLoading}
        className="w-full items-center gap-2 uppercase"
      >
        {isLoading ? (
          <>
            <LoaderCircle size={15} className="animate-spin" />
            <span>Enviando</span>
          </>
        ) : (
          <>
            <Send size={15} />
            <span>Envie-me uma mensagem</span>
          </>
        )}
      </Button>
    </form>
  );
}

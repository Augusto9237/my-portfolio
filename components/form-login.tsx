"use client"
import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
import { z } from "zod"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { toast } from "sonner"
import { useState } from "react"

const formSchema = z.object({
    email: z.string().min(2, {
        message: "Username must be at least 2 characters.",
    }),
    password: z.string().min(2, {
        message: "Username must be at least 2 characters.",
    }),
})

type FormValues = z.infer<typeof formSchema>

export function FormLogin() {
    const [isLoding, setIsLoading] = useState(false)
    const form = useForm<FormValues>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            email: "",
            password: "",
        },
    })

    async function onSubmit(values: FormValues) {
        setIsLoading(true)
        console.log(values)
        try {
            // await CreateMessage({
            //     message: {
            //         name: values.name,
            //         email: values.email,
            //         phone: values.phone,
            //         message: values.message,
            //     }
            // })
            form.reset()
            toast.success("Mensagem enviada com sucesso, obgrigado! Em breve entrarei em contado")
            setIsLoading(false)
        } catch (error) {
            console.log(error)
            setIsLoading(false)
        }
    }

    return (
        <>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                <Controller
                    control={form.control}
                    name="email"
                    render={({ field, fieldState }) => (
                        <div className="space-y-2">
                            <label htmlFor="email" className="text-sm font-medium">E-mail</label>
                            <Input id="email" placeholder="Digite seu email" {...field} type="email" />
                            {fieldState.error && (
                                <p className="text-sm font-medium text-destructive">{fieldState.error.message}</p>
                            )}
                        </div>
                    )}
                />

                <Controller
                    control={form.control}
                    name="password"
                    render={({ field, fieldState }) => (
                        <div className="space-y-2">
                            <label htmlFor="password" className="text-sm font-medium">Senha</label>
                            <Input id="password" placeholder="Digite sua senha" {...field} type="password" />
                            {fieldState.error && (
                                <p className="text-sm font-medium text-destructive">{fieldState.error.message}</p>
                            )}
                        </div>
                    )}
                />

                <div className="w-full pt-8">
                    <Button type="submit" variant={isLoding ? "outline" : "default"} disabled={isLoding} className="w-full items-center gap-1 uppercase">
                        {isLoding ? (
                            <>
                                <div role="status">
                                    <svg aria-hidden="true" className="w-4 h-4 text-white/20 animate-spin dark:text-gray-600 fill-white" viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908ZM9.08144 50.5908C9.08144 73.1891 27.4011 91.5091 50 91.5091C72.5989 91.5091 90.9186 73.1891 90.9186 50.5908C90.9186 27.9921 72.5989 9.67201 50 9.67201C27.4011 9.67201 9.08144 27.9921 9.08144 50.5908Z" fill="currentColor" />
                                        <path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9117 97.0074 33.5539C95.2932 28.8229 92.871 24.3692 89.8167 20.348C85.8453 15.1192 80.8824 10.7239 75.2124 7.41289C69.5424 4.10196 63.2751 1.94025 56.7698 1.05124C51.766 0.367541 46.6971 0.446179 41.734 1.27873C39.261 1.69357 37.813 4.19782 38.4501 6.62325C39.087 9.04869 41.5696 10.4718 44.0506 10.1074C47.8511 9.5486 41.5696 10.4718 44.0506 10.1074C47.8511 9.5486 41.7195 9.52651 55.5402 10.0491C60.8641 10.7764 65.9924 12.5457 70.6331 15.2553C75.2738 17.965 79.3348 21.5614 82.5849 25.841C84.9174 28.9121 86.7994 32.2918 88.1811 35.8758C89.0833 38.2158 91.5423 39.6781 93.9676 39.0409Z" fill="currentColor" />
                                    </svg>
                                    <span className="sr-only">Loading...</span>
                                </div>
                                <div className="mt-[2px]">Enviando</div>
                            </>
                        ) : (
                            <div className="mt-[2px]">Entrar</div>
                        )}
                    </Button>
                </div>
            </form>
            <div className="w-full flex items-center justify-center">
                <span className="text-sm">Esqueceu a sua senha ?</span>
                <Button variant="link" type="button" className="px-2">
                    clique aqui
                </Button>
            </div>
        </>
    )
}

import * as React from "react"
import Image from "next/image"
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel"
import { AspectRatio } from "./ui/aspect-ratio"

interface CarouselProps {
    images: string[]
    projectName?: string
}

export function CarouselProject({ images, projectName }: CarouselProps) {
    return (
        <Carousel className="w-full">
            <CarouselContent>
                {images.map((img, index) => (
                    <CarouselItem key={index}>
                        <AspectRatio ratio={16 / 9} className="overflow-hidden rounded-md">
                            <Image
                                src={img}
                                fill
                                className="object-fill"
                                sizes="(max-width: 768px) 100vw, 50vw"
                                alt={
                                    projectName
                                        ? `${projectName} — imagem ${index + 1}`
                                        : `Imagem do projeto ${index + 1}`
                                }
                            />
                        </AspectRatio>
                    </CarouselItem>
                ))}
            </CarouselContent>
            <CarouselPrevious className="bg-transparent hover:bg-transparent text-white/80 hover:text-white border-none -left-7 size-6" />
            <CarouselNext className="bg-transparent hover:bg-transparent text-white/80 hover:text-white border-none -right-7 size-6" />
        </Carousel>
    )
}

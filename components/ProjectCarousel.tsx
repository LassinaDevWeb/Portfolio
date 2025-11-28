import React from 'react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from './ui/carousel';

interface ProjectCarouselProps {
  images: string[];
}

export function ProjectCarousel({ images }: ProjectCarouselProps) {
  return (
    <Carousel className="w-full" opts={{ loop: true }}>
      <CarouselContent>
        {images.map((image, index) => (
          <CarouselItem key={index}>
            <div className="aspect-video bg-gray-100 rounded-lg overflow-hidden">
              <img
                src={image}
                alt={`Project screenshot ${index + 1}`}
                className="w-full h-full object-cover"
              />
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="left-2 cursor-pointer" />
      <CarouselNext className="right-2 cursor-pointer" />
    </Carousel>
  );
}
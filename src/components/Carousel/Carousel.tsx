import { cva, type VariantProps } from "class-variance-authority";
import React, { useState, useEffect, useCallback } from "react";
import { cn } from "@/libs/utils";
import { ChevronLeft, ChevronRight } from "lucide-react";

const carouselVariants = cva(
  "relative w-full overflow-hidden rounded-lg bg-gray-100 shadow-lg",
  {
    variants: {
      variant: {
        light: "bg-white border border-gray-200",
        dark: "bg-slate-900 border border-slate-700",
        gradient: "bg-gradient-to-r from-indigo-500 to-purple-500",
      },
      size: {
        sm: "h-48",
        md: "h-64",
        lg: "h-96",
        xl: "h-[500px]",
        full: "h-screen",
      },
    },
    defaultVariants: {
      variant: "light",
      size: "md",
    },
  }
);

interface CarouselSlide {
  id: string | number;
  image: string;
  title?: string;
  description?: string;
  alt?: string;
}

interface CarouselProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof carouselVariants> {
  slides: CarouselSlide[];
  autoPlay?: boolean;
  autoPlayInterval?: number;
  showIndicators?: boolean;
  showControls?: boolean;
  onSlideChange?: (index: number) => void;
  className?: string;
}

const Carousel = React.forwardRef<HTMLDivElement, CarouselProps>(
  (
    {
      slides,
      autoPlay = true,
      autoPlayInterval = 5000,
      showIndicators = true,
      showControls = true,
      onSlideChange,
      variant,
      size,
      className,
      ...props
    },
    ref
  ) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isAutoPlaying, setIsAutoPlaying] = useState(autoPlay);

    const goToSlide = useCallback(
      (index: number) => {
        const newIndex = (index + slides.length) % slides.length;
        setCurrentIndex(newIndex);
        onSlideChange?.(newIndex);
      },
      [slides.length, onSlideChange]
    );

    const goToPrevious = useCallback(() => {
      goToSlide(currentIndex - 1);
    }, [currentIndex, goToSlide]);

    const goToNext = useCallback(() => {
      goToSlide(currentIndex + 1);
    }, [currentIndex, goToSlide]);

    useEffect(() => {
      if (!isAutoPlaying || !autoPlay) return;

      const interval = setInterval(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % slides.length);
      }, autoPlayInterval);

      return () => clearInterval(interval);
    }, [isAutoPlaying, autoPlay, slides.length, autoPlayInterval]);

    if (!slides || slides.length === 0) {
      return (
        <div
          className={cn(
            carouselVariants({ variant, size }),
            "flex items-center justify-center text-gray-500"
          )}
        >
          No slides provided
        </div>
      );
    }

    return (
      <div
        ref={ref}
        className={cn(carouselVariants({ variant, size }), className)}
        onMouseEnter={() => setIsAutoPlaying(false)}
        onMouseLeave={() => setIsAutoPlaying(autoPlay)}
        {...props}
      >
        {/* Slides Container */}
        <div className="relative w-full h-full overflow-hidden">
          {slides.map((slide, index) => (
            <div
              key={slide.id}
              className={`absolute w-full h-full transition-opacity duration-500 ease-in-out ${
                index === currentIndex ? "opacity-100" : "opacity-0"
              }`}
            >
              <img
                src={slide.image}
                alt={slide.alt || `Slide ${index + 1}`}
                className="w-full h-full object-cover"
              />

              {/* Text Overlay */}
              {(slide.title || slide.description) && (
                <div className="absolute inset-0 bg-black/30 flex flex-col items-center justify-center text-white p-4">
                  {slide.title && (
                    <h2 className="text-2xl md:text-4xl font-bold mb-2 text-center">
                      {slide.title}
                    </h2>
                  )}
                  {slide.description && (
                    <p className="text-sm md:text-lg text-center max-w-2xl">
                      {slide.description}
                    </p>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Controls */}
        {showControls && (
          <>
            {/* Previous Button */}
            <button
              onClick={goToPrevious}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-white/20 hover:bg-white/40 text-white rounded-full p-2 transition-all duration-200 backdrop-blur-sm"
              aria-label="Previous slide"
            >
              <ChevronLeft size={24} />
            </button>

            {/* Next Button */}
            <button
              onClick={goToNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-white/20 hover:bg-white/40 text-white rounded-full p-2 transition-all duration-200 backdrop-blur-sm"
              aria-label="Next slide"
            >
              <ChevronRight size={24} />
            </button>
          </>
        )}

        {/* Indicators */}
        {showIndicators && (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 flex gap-2">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`transition-all duration-300 rounded-full ${
                  index === currentIndex
                    ? "w-8 h-2 bg-white"
                    : "w-2 h-2 bg-white/50 hover:bg-white/70"
                }`}
                aria-label={`Go to slide ${index + 1}`}
                aria-current={index === currentIndex}
              />
            ))}
          </div>
        )}
      </div>
    );
  }
);

Carousel.displayName = "Carousel";

export { Carousel, carouselVariants };
export type { CarouselProps, CarouselSlide };

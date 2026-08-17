import { cva, type VariantProps } from "class-variance-authority";
import React, { useState } from "react";
import { cn } from "@/libs/utils";

const tooltipVariants = cva(
  "absolute whitespace-nowrap px-3 py-2 text-xs font-medium rounded-md shadow-lg opacity-0 pointer-events-none transition-all duration-200 z-50",
  {
    variants: {
      variant: {
        dark: "bg-slate-900 text-white",
        light: "bg-white text-slate-900 border border-slate-200 shadow-xl",
        primary: "bg-indigo-600 text-white",
        success: "bg-green-600 text-white",
        warning: "bg-yellow-500 text-white",
        error: "bg-red-600 text-white",
      },
      position: {
        top: "bottom-full left-1/2 -translate-x-1/2 mb-2",
        bottom: "top-full left-1/2 -translate-x-1/2 mt-2",
        left: "right-full top-1/2 -translate-y-1/2 mr-2",
        right: "left-full top-1/2 -translate-y-1/2 ml-2",
      },
      size: {
        sm: "text-xs px-2 py-1",
        md: "text-sm px-3 py-2",
        lg: "text-base px-4 py-3",
      },
    },
    defaultVariants: {
      variant: "dark",
      position: "top",
      size: "md",
    },
  }
);

interface TooltipProps extends VariantProps<typeof tooltipVariants> {
  content: React.ReactNode;
  children: React.ReactNode;
  delay?: number;
  className?: string;
  asChild?: boolean;
  hasArrow?: boolean;
  disabled?: boolean;
}

const Tooltip = React.forwardRef<HTMLDivElement, TooltipProps>(
  (
    {
      content,
      children,
      variant,
      position,
      size,
      delay = 200,
      className,
      hasArrow = true,
      disabled = false,
      ...props
    },
    ref
  ) => {
    const [isVisible, setIsVisible] = useState(false);
    const [showTimeout, setShowTimeout] = useState<ReturnType<typeof setTimeout> | null>(null);

    const handleMouseEnter = () => {
      if (disabled) return;
      const timeout = setTimeout(() => {
        setIsVisible(true);
      }, delay);
      setShowTimeout(timeout);
    };

    const handleMouseLeave = () => {
      if (showTimeout) clearTimeout(showTimeout);
      setIsVisible(false);
    };

    return (
      <div
        className="relative inline-block"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        role="tooltip"
        aria-label={typeof content === 'string' ? content : undefined}
        {...props}
      >
        {/* Trigger element */}
        <div className="inline-block">{children}</div>

        {/* Tooltip content */}
        <div
          ref={ref}
          className={cn(
            tooltipVariants({ variant, position, size }),
            isVisible && "opacity-100 pointer-events-auto",
            className
          )}
        >
          {content}
          
          {/* Arrow */}
          {hasArrow && (
            <div
              className="absolute w-2 h-2 bg-inherit"
              style={{
                ...(position === "top" && {
                  bottom: "-4px",
                  left: "50%",
                  transform: "translateX(-50%) rotate(45deg)",
                  backgroundColor: variant === "light" ? "white" : undefined,
                  borderRight: variant === "light" ? "1px solid #e2e8f0" : undefined,
                  borderBottom: variant === "light" ? "1px solid #e2e8f0" : undefined,
                }),
                ...(position === "bottom" && {
                  top: "-4px",
                  left: "50%",
                  transform: "translateX(-50%) rotate(45deg)",
                }),
                ...(position === "left" && {
                  right: "-4px",
                  top: "50%",
                  transform: "translateY(-50%) rotate(45deg)",
                }),
                ...(position === "right" && {
                  left: "-4px",
                  top: "50%",
                  transform: "translateY(-50%) rotate(45deg)",
                }),
              }}
            />
          )}
        </div>
      </div>
    );
  }
);

Tooltip.displayName = "Tooltip";

export { Tooltip, tooltipVariants };
export type { TooltipProps };

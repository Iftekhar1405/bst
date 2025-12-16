import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";

import { Loader } from "lucide-react";
import { cn } from "~/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-[color,box-shadow] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
  {
    variants: {
      variant: {
        default:
          "bg-black text-white shadow-lg hover:bg-gray-900 focus-visible:ring-2 focus-visible:ring-gray-700 border border-gray-800 transition-all duration-200",
        destructive:
          "bg-red-900 text-white shadow-lg hover:bg-red-800 focus-visible:ring-2 focus-visible:ring-red-700 border border-red-800 transition-all duration-200",
        outline:
          "border-2 border-gray-800 bg-transparent text-black shadow-lg hover:bg-gray-900 hover:text-white hover:border-gray-700 transition-all duration-200",
        secondary:
          "bg-gray-900 text-gray-100 shadow-lg hover:bg-gray-800 border border-gray-700 transition-all duration-200",
        ghost:
          "text-black hover:text-gray transition-all duration-200",
        link:
          "text-black underline-offset-4 hover:underline transition-colors duration-200",
      },
      size: {
        default: "h-9 px-4 py-2 has-[>svg]:px-3",
        sm: "h-8 rounded-md px-3 has-[>svg]:px-2.5",
        xs: "h-6 rounded-md px-2 has-[>svg]:px-1",
        lg: "h-10 rounded-md px-6 has-[>svg]:px-4",
        icon: "size-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

function Button({
  className,
  variant,
  size,
  isLoading,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
    isLoading?: boolean;
  }) {
  const Comp = asChild ? Slot : "button";
  const type = props.type ?? 'button'
  return (
    <Comp
      data-slot="button"
      className={
        cn(buttonVariants({ variant, size, className })) + " cursor-pointer"
      }
      disabled={isLoading}
      {...props}
      type={type}
    >
      {isLoading && <Loader className="animate-spin" />}
      {props.children}
    </Comp>
  );
}

export { Button, buttonVariants };


import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

/**
 * Square, uppercase, wide-tracked: the Atelier button language.
 * Exported `buttonVariants` can be applied to <a>/<Link> as well.
 */
const buttonVariants = cva(
  "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2.5 whitespace-nowrap border text-[11px] font-medium uppercase tracking-[0.18em] transition-colors outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-champagne disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-3.5 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "border-primary bg-primary text-primary-foreground hover:bg-transparent hover:text-primary",
        outline:
          "border-ink/40 bg-transparent text-ink hover:border-ink hover:bg-ink hover:text-off-white",
        light:
          "border-off-white bg-off-white text-ink hover:bg-transparent hover:text-off-white",
        ghost:
          "border-off-white/60 bg-transparent text-off-white hover:bg-off-white hover:text-ink",
        link: "border-transparent px-0 normal-case tracking-[0.08em] underline-offset-4 hover:underline",
      },
      size: {
        default: "min-h-12 px-6 py-3",
        sm: "min-h-10 px-4 py-2",
        lg: "min-h-14 px-8 py-4",
        icon: "size-10",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
);

function Button({
  className,
  variant,
  size,
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}

export { Button, buttonVariants };

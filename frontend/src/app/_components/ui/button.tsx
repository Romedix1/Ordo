import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

export const buttonVariants = cva(
  "h-fit gap-2 rounded-lg flex items-center justify-center py-2 px-4 text-sm font-medium transition-colors duration-300 focus-ring hover:cursor-pointer disabled:opacity-50 disabled:pointer-events-none",
  {
    variants: {
      variant: {
        primary: "bg-primary text-primary-foreground hover:bg-primary/80",
        secondary: "bg-secondary text-foreground hover:bg-secondary/80",
        ghost:
          "bg-transparent text-muted-foreground hover:bg-secondary/80 hover:text-foreground",
        destructive:
          "bg-destructive text-primary-foreground hover:bg-destructive/80",
        link: "p-0 px-1 text-xs rounded-md text-primary underline-offset-4 enabled:hover:underline enabled:hover:text-primary/90 disabled:opacity-100 disabled:text-zinc-500",
      },
    },
    defaultVariants: {
      variant: "primary",
    },
  },
);

export const Button = ({
  className,
  variant = "primary",
  nativeButton,
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) => {
  const isNative = nativeButton ?? (props.render ? false : true);

  return (
    <ButtonPrimitive
      data-slot="button"
      nativeButton={isNative}
      className={cn(buttonVariants({ variant, className }))}
      {...props}
    />
  );
};

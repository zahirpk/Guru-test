import { cva } from "class-variance-authority";
export const buttonStyles = cva(
  "font-semibold rounded-md transition-all active:scale-95",
  {
    variants: {
      size: {
        sm: "px-2 py-1 text-sm",
        md: "px-4 py-2 text-base",
        lg: "px-8 py-4 text-xl",
      },
      borderWeight: {
        light: "[--border-width:1px]",
        heavy: "[--border-width:4px]",
      },
    },
    defaultVariants: {
      size: "md",
      borderWeight:"heavy"
    },
  },
);

import Link from "next/link";
import { forwardRef, type AnchorHTMLAttributes, type ButtonHTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/cn";

export type ButtonVariant = "primary" | "secondary" | "amazon" | "primaryOnDark" | "secondaryOnDark";
type Size = "md" | "sm";

const base =
  "cta-text inline-flex items-center justify-center gap-2 rounded-[4px] px-6 text-center transition-colors duration-300 disabled:cursor-not-allowed disabled:opacity-50 select-none";
const sizes: Record<Size, string> = { md: "min-h-[52px]", sm: "min-h-[44px] px-4" };
const variants: Record<ButtonVariant, string> = {
  primary: "bg-burgundy text-white hover:bg-burgundy-700",
  secondary: "border-[1.5px] border-burgundy text-burgundy hover:bg-burgundy hover:text-white",
  amazon: "bg-charcoal text-white hover:bg-[#3a3436]",
  primaryOnDark: "bg-beige text-burgundy hover:bg-cream",
  secondaryOnDark: "border-[1.5px] border-beige text-beige hover:bg-beige hover:text-burgundy",
};

export const buttonClass = (variant: ButtonVariant = "primary", size: Size = "md", className?: string) =>
  cn(base, sizes[size], variants[variant], className);

interface Common { variant?: ButtonVariant; size?: Size; children: ReactNode; className?: string }

export const Button = forwardRef<HTMLButtonElement, Common & ButtonHTMLAttributes<HTMLButtonElement>>(
  ({ variant = "primary", size = "md", className, type = "button", ...rest }, ref) => (
    <button ref={ref} type={type} className={buttonClass(variant, size, className)} {...rest} />
  ),
);
Button.displayName = "Button";

export function ButtonLink({ href, variant = "primary", size = "md", className, ...rest }: Common & { href: string } & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return <Link href={href} className={buttonClass(variant, size, className)} {...rest} />;
}

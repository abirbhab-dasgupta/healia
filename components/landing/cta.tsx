import { cva } from "class-variance-authority";

/** Landing-page call-to-action styles. Apply to <Link>/<a>: className={ctaVariants({ variant: "primary" })} */
export const ctaVariants = cva(
    "inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-[10px] border border-transparent text-[13px] font-semibold tracking-[.01em] transition-colors duration-200 [&_svg]:size-[15px] [&_svg]:shrink-0",
    {
        variants: {
            variant: {
                primary: "bg-deep-pine text-white hover:bg-brand",
                outline: "border-ink bg-transparent text-ink hover:bg-ink hover:text-white",
                inverse: "relative z-10 bg-white text-deep-pine hover:bg-mint",
            },
            size: {
                default: "min-h-12 px-6",
                sm: "min-h-11 px-[22px]",
            },
        },
        defaultVariants: { variant: "primary", size: "default" },
    },
);
import { t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { J as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { h as cn } from "./store-DjfCo_Ad.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/button-BEZopMS-.js
var import_jsx_runtime = require_jsx_runtime();
var buttonVariants = cva("inline-flex items-center justify-center gap-2 font-medium transition-opacity duration-150 disabled:opacity-40 disabled:pointer-events-none active:scale-[0.98] min-h-11", {
	variants: {
		variant: {
			primary: "bg-accent text-accent-fg hover:opacity-90",
			secondary: "bg-surface-2 text-ink border border-line hover:bg-surface",
			ghost: "text-ink hover:bg-surface-2",
			outline: "border border-line bg-surface text-ink hover:bg-surface-2"
		},
		size: {
			sm: "h-9 px-3 text-sm rounded-[8px]",
			md: "h-11 px-4 text-[15px] rounded-[12px]",
			lg: "h-12 px-5 text-base rounded-[14px]"
		}
	},
	defaultVariants: {
		variant: "primary",
		size: "md"
	}
});
function Button({ className, variant, size, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		className: cn(buttonVariants({
			variant,
			size
		}), className),
		...props
	});
}
//#endregion
export { Button as t };

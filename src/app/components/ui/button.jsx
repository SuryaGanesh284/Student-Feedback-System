import * as React from "react";
import { cn } from "./utils";

function Button({ className, variant = "default", asChild = false, children, ...props }) {
  const Comp = asChild ? "span" : "button";
  const variantClass = variant === "outline" ? "btn-outline" : "btn";

  return (
    <Comp data-slot="button" className={cn(variantClass, className)} {...props}>
      {children}
    </Comp>
  );
}

export { Button };
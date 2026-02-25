"use client";

import * as React from "react";
import { cn } from "./utils";

function Textarea({ className, ...props }) {
  return (
    <textarea
      data-slot="textarea"
      className={cn("form-input", className)}
      {...props}
    />
  );
}

export { Textarea };
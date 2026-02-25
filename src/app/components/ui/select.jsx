"use client";

import * as React from "react";
import { cn } from "./utils";

/* Lightweight select wrappers — project now uses native selects in forms.
   These components remain as simple passthroughs so existing imports don't break. */

function Select({ children, className, ...props }) {
  return (
    <div data-slot="select" className={cn(className)} {...props}>
      {children}
    </div>
  );
}

function SelectTrigger({ children, className, ...props }) {
  return (
    <div data-slot="select-trigger" className={cn(className)} {...props}>
      {children}
    </div>
  );
}

function SelectContent({ children, className, ...props }) {
  return (
    <div data-slot="select-content" className={cn(className)} {...props}>
      {children}
    </div>
  );
}

function SelectValue(props) {
  return <span data-slot="select-value" {...props} />;
}

function SelectGroup(props) {
  return <div data-slot="select-group" {...props} />;
}

function SelectItem({ children, className, ...props }) {
  return (
    <div data-slot="select-item" className={cn(className)} {...props}>
      {children}
    </div>
  );
}

function SelectLabel(props) {
  return <div data-slot="select-label" {...props} />;
}

function SelectSeparator(props) {
  return <div data-slot="select-separator" {...props} />;
}

function SelectScrollUpButton(props) {
  return <div data-slot="select-scroll-up-button" {...props} />;
}

function SelectScrollDownButton(props) {
  return <div data-slot="select-scroll-down-button" {...props} />;
}

export {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectScrollDownButton,
  SelectScrollUpButton,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
};
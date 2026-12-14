// glide-ui: 45
//
// Toast — imperative toast notifications (sonner-backed). Mount <Toaster /> once at app root; emit from anywhere via toast(...).
// exports: Toaster (component), toast (function with .success/.error/.warning/.info/.promise/.message)
// Toaster props: position? (default "bottom-center"), visibleToasts? (default 3), ToasterProps from sonner
// toast("Saved")   toast.success("Done")   toast.error("Failed")   toast.promise(p, { loading, success, error })
// toast.success / .warning / .error also tap the phone (see Haptic)

import React, { useEffect, useState } from "react";
import { Toaster as Sonner, toast as sonnerToast, type ToasterProps } from "sonner";
import { cn } from "@glide/cn";
import { haptic, type HapticKind } from "./Haptic";

type ToastFn = typeof sonnerToast.success;

/** A toast method that taps the phone as it shows. */
const felt =
  (show: ToastFn, kind: HapticKind): ToastFn =>
  (...args) => {
    haptic(kind);
    return show(...args);
  };

/** sonner's `toast`, with a haptic on `success`, `warning` and `error`
 *  (plain, info, loading and promise toasts stay silent). Same call shapes,
 *  same return values. */
export const toast: typeof sonnerToast = Object.assign(
  (...args: Parameters<typeof sonnerToast>) => sonnerToast(...args),
  sonnerToast,
  {
    success: felt(sonnerToast.success, "success"),
    warning: felt(sonnerToast.warning, "warning"),
    error: felt(sonnerToast.error, "error"),
  },
);

/** The resolved color scheme, read from `data-scheme` or a `.dark` class on `<html>`. */
function readScheme(): "light" | "dark" {
  if (typeof document === "undefined") return "light";
  const root = document.documentElement;
  return root.getAttribute("data-scheme") === "dark" ||
    root.classList.contains("dark")
    ? "dark"
    : "light";
}

/**
 * Toast notification host. Mount once at the root of your app. Toasts are
 * emitted imperatively from anywhere via `toast(...)` / `toast.success(...)` /
 * `toast.error(...)` / etc. Theme follows the app's resolved scheme.
 */
export function Toaster({ className, ...props }: ToasterProps) {
  const [theme, setTheme] = useState<"light" | "dark">(readScheme);

  useEffect(() => {
    if (typeof document === "undefined") return;
    const observer = new MutationObserver(() => setTheme(readScheme()));
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-scheme", "class"],
    });
    return () => observer.disconnect();
  }, []);

  return (
    <Sonner
      data-slot="toaster"
      theme={theme}
      position="bottom-center"
      visibleToasts={3}
      className={cn("toaster group", className)}
      style={
        {
          "--border-radius": "var(--radius-xl)",
          "--normal-bg": "var(--color-primary)",
          "--normal-text": "var(--color-background)",
          "--normal-border": "transparent",
          "--success-bg": "var(--color-success)",
          "--success-text": "var(--color-background)",
          "--success-border": "transparent",
          "--error-bg": "var(--color-error)",
          "--error-text": "var(--color-background)",
          "--error-border": "transparent",
          "--warning-bg": "var(--color-warning)",
          "--warning-text": "var(--color-background)",
          "--warning-border": "transparent",
          "--info-bg": "var(--color-info)",
          "--info-text": "var(--color-background)",
          "--info-border": "transparent",
        } as React.CSSProperties
      }
      toastOptions={{
        classNames: {
          description: "!text-background/70",
          actionButton: "!bg-background !text-primary",
          cancelButton: "!bg-background/20 !text-background",
        },
      }}
      {...props}
    />
  );
}
Toaster.displayName = "Toaster";

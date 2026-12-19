"use client"

import { Toaster as Sonner, ToasterProps } from "sonner"

/* Single light theme — the app no longer ships a theme provider, so the
   toaster is always light and inherits the light token values. */
const Toaster = ({ ...props }: ToasterProps) => {
  return (
    <Sonner
      theme="light"
      className="toaster group"
      style={
        {
          "--normal-bg": "var(--popover)",
          "--normal-text": "var(--popover-foreground)",
          "--normal-border": "var(--border)",
        } as React.CSSProperties
      }
      {...props}
    />
  )
}

export { Toaster }

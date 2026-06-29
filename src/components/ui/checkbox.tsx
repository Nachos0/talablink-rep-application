"use client"

import * as React from "react"
import { CheckIcon } from "lucide-react"

import { cn } from "@/lib/utils"

type CheckboxProps = Omit<React.ComponentProps<"input">, "onChange" | "type"> & {
  onCheckedChange?: (checked: boolean) => void
}

function Checkbox({ className, onCheckedChange, disabled, ...props }: CheckboxProps) {
  return (
    <span className={cn("relative block size-5 shrink-0", className)}>
      <input
        {...props}
        type="checkbox"
        disabled={disabled}
        onChange={(event) => onCheckedChange?.(event.currentTarget.checked)}
        className="peer absolute inset-0 z-10 size-full cursor-pointer opacity-0 disabled:cursor-not-allowed"
      />
      <span className="pointer-events-none absolute inset-0 grid place-items-center rounded-[5px] border border-input bg-white text-white transition-[background-color,border-color,box-shadow] duration-150 peer-checked:border-primary peer-checked:bg-primary peer-focus-visible:border-ring peer-focus-visible:ring-3 peer-focus-visible:ring-ring/40 peer-disabled:opacity-50 peer-checked:[&_svg]:scale-100 peer-checked:[&_svg]:opacity-100">
        <CheckIcon aria-hidden="true" className="size-3.5 scale-75 opacity-0 transition-[transform,opacity] duration-150" />
      </span>
    </span>
  )
}

export { Checkbox }

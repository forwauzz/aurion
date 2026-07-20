import Image from "next/image"

import { cn } from "@/lib/utils"

/**
 * PeriTwin brand mark — twin profiles forming a stethoscope around a circuit
 * tree. Source asset ships at 512×512 with a transparent background.
 */
export function PeriMark({ className }: { className?: string }) {
  return (
    <Image
      src="/peritwin-mark.png"
      alt=""
      aria-hidden
      width={512}
      height={512}
      priority
      className={cn("object-contain", className)}
    />
  )
}

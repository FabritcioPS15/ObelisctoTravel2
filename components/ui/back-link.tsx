import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { cn } from "@/lib/utils"

interface BackLinkProps {
  href: string
  label: string
  className?: string
}

export function BackLink({ href, label, className }: BackLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-black/40 py-2 pl-2 pr-5 text-sm font-semibold text-white shadow-lg backdrop-blur-md transition-all duration-300 hover:-translate-x-0.5 hover:border-white/40 hover:bg-black/60",
        className
      )}
    >
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary text-white transition-transform duration-300 group-hover:-translate-x-0.5">
        <ArrowLeft className="h-4 w-4" />
      </span>
      <span className="whitespace-nowrap">{label}</span>
    </Link>
  )
}

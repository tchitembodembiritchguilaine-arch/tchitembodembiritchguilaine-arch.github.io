import type { SVGProps } from 'react'

/** Pictogramme WhatsApp (bulle et combiné), dessiné dans le style des icônes Lucide. */
export default function WhatsAppIcon({ size = 18, strokeWidth = 1.75, ...props }: SVGProps<SVGSVGElement> & { size?: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M3.6 20.4 4.9 16.6A8.6 8.6 0 1 1 7.6 19.2Z" />
      <path d="M9.2 8.2c.2-.5.5-.6.8-.6h.5c.2 0 .4.1.5.4l.7 1.6c.1.3 0 .5-.1.7l-.6.7c.6 1.2 1.6 2.2 2.8 2.8l.7-.6c.2-.2.5-.2.7-.1l1.6.7c.3.1.4.3.4.5v.5c0 .3-.1.6-.6.8-.6.3-1.4.4-2.4 0-2.2-.8-4.2-2.8-5-5-.4-1-.3-1.8 0-2.4Z" />
    </svg>
  )
}

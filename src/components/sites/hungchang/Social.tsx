import { cn } from "@/lib/utils";
import { socials, type SocialKey } from "./data";

export function SocialIcon({ name, className }: { name: SocialKey; className?: string }) {
  if (name === "line") {
    return (
      <svg viewBox="0 0 48 48" className={className} aria-hidden>
        <rect width="48" height="48" rx="12" fill="#06C755" />
        <path
          fill="#fff"
          d="M24 9.5c-9.1 0-16.5 6-16.5 13.4 0 6.6 5.9 12.2 13.8 13.2.5.1 1.3.4 1.5.9.2.4.1 1.1.1 1.5l-.2 1.4c-.1.4-.3 1.6 1.4.9 1.7-.7 9.2-5.4 12.5-9.3 2.3-2.5 3.4-5.1 3.4-8.6C40.5 15.5 33.1 9.5 24 9.5z"
        />
        <path
          fill="#06C755"
          d="M14.4 27h3.2c.5 0 .8-.4.8-.8s-.4-.8-.8-.8h-2.4v-5.6c0-.5-.4-.8-.8-.8s-.8.4-.8.8v6.4c0 .5.4.8.8.8zm6.2-.8v-6.4c0-.5-.4-.8-.8-.8s-.8.4-.8.8v6.4c0 .5.4.8.8.8s.8-.3.8-.8zm7.4 0v-6.4c0-.5-.4-.8-.8-.8s-.8.4-.8.8v4l-3.3-4.5c-.2-.2-.4-.3-.7-.3-.5 0-.8.4-.8.8v6.4c0 .5.4.8.8.8s.8-.4.8-.8v-4l3.3 4.5c.2.2.4.3.7.3.5 0 .8-.3.8-.8zm5.2-4c.5 0 .8.4.8.8s-.4.8-.8.8h-2.4v1.6h2.4c.5 0 .8.4.8.8s-.4.8-.8.8h-3.2c-.5 0-.8-.4-.8-.8v-6.4c0-.5.4-.8.8-.8h3.2c.5 0 .8.4.8.8s-.4.8-.8.8h-2.4v1.6h2.4z"
        />
      </svg>
    );
  }
  if (name === "whatsapp") {
    return (
      <svg viewBox="0 0 48 48" className={className} aria-hidden>
        <circle cx="24" cy="24" r="24" fill="#25D366" />
        <path
          fill="none"
          stroke="#fff"
          strokeWidth="2.6"
          strokeLinejoin="round"
          d="M24 11.5c-6.9 0-12.5 5.6-12.5 12.5 0 2.3.6 4.4 1.7 6.3L11.5 36.5l6.4-1.7c1.8 1 3.9 1.6 6.1 1.6 6.9 0 12.5-5.6 12.5-12.5S30.9 11.5 24 11.5z"
        />
        <path
          fill="#fff"
          d="M19.6 17.6c-.3-.6-.6-.6-.9-.6h-.8c-.3 0-.7.1-1 .5-.4.4-1.3 1.3-1.3 3.2s1.4 3.7 1.6 3.9c.2.3 2.7 4.3 6.6 5.8 3.3 1.3 3.9 1 4.7 1 .7-.1 2.3-.9 2.6-1.9.3-.9.3-1.7.2-1.9-.1-.2-.3-.3-.7-.5l-2.4-1.2c-.3-.1-.6-.2-.8.2-.2.4-.9 1.2-1.1 1.4-.2.2-.4.3-.8.1-.4-.2-1.6-.6-3-1.9-1.1-1-1.9-2.2-2.1-2.6-.2-.4 0-.6.2-.8l.6-.7c.2-.2.3-.4.4-.7.1-.3.1-.5 0-.7l-1-2.6z"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      <circle cx="24" cy="24" r="24" fill="#111" />
      <path
        fill="#25F4EE"
        d="M27.3 10.5h-4.4v17.6c0 2.2-1.8 3.9-3.9 3.9s-3.9-1.8-3.9-3.9 1.8-3.9 3.9-3.9c.4 0 .8.1 1.2.2v-4.5c-.4-.1-.8-.1-1.2-.1-4.6 0-8.4 3.8-8.4 8.4s3.8 8.4 8.4 8.4 8.4-3.8 8.4-8.4v-9c1.7 1.2 3.8 2 6 2v-4.4c-3.4 0-6.1-2.8-6.1-6.3z"
        transform="translate(-1.2 -1)"
      />
      <path
        fill="#FE2C55"
        d="M27.3 10.5h-4.4v17.6c0 2.2-1.8 3.9-3.9 3.9s-3.9-1.8-3.9-3.9 1.8-3.9 3.9-3.9c.4 0 .8.1 1.2.2v-4.5c-.4-.1-.8-.1-1.2-.1-4.6 0-8.4 3.8-8.4 8.4s3.8 8.4 8.4 8.4 8.4-3.8 8.4-8.4v-9c1.7 1.2 3.8 2 6 2v-4.4c-3.4 0-6.1-2.8-6.1-6.3z"
        transform="translate(1.2 1)"
      />
      <path
        fill="#fff"
        d="M27.3 10.5h-4.4v17.6c0 2.2-1.8 3.9-3.9 3.9s-3.9-1.8-3.9-3.9 1.8-3.9 3.9-3.9c.4 0 .8.1 1.2.2v-4.5c-.4-.1-.8-.1-1.2-.1-4.6 0-8.4 3.8-8.4 8.4s3.8 8.4 8.4 8.4 8.4-3.8 8.4-8.4v-9c1.7 1.2 3.8 2 6 2v-4.4c-3.4 0-6.1-2.8-6.1-6.3z"
      />
    </svg>
  );
}

/** Row of social links. Accounts without a link yet fall back to the contact section. */
export function SocialLinks({ size = "md", withLabel = false, className }: { size?: "sm" | "md"; withLabel?: boolean; className?: string }) {
  return (
    <ul className={cn("flex flex-wrap items-center gap-3", className)}>
      {socials.map((s) => (
        <li key={s.key}>
          <a
            href={s.href || "#contact"}
            target={s.href ? "_blank" : undefined}
            rel={s.href ? "noreferrer" : undefined}
            aria-label={s.label}
            title={s.label}
            className="flex min-h-11 min-w-11 items-center gap-2 transition-transform hover:-translate-y-0.5 lg:min-h-0 lg:min-w-0"
          >
            <SocialIcon name={s.key} className={size === "sm" ? "size-8" : "size-11"} />
            {withLabel && <span className="font-quicksand text-sm font-bold text-[#222]">{s.label}</span>}
          </a>
        </li>
      ))}
    </ul>
  );
}

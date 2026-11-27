import { Link } from 'react-router'

export function AuthSwitch({ text, linkLabel, to }: { text?: string; linkLabel: string; to: string }) {
  return (
    <p>
      {text ? `${text} ` : null}
      <Link to={to} className="inline-flex items-center gap-1.5 font-medium text-burgundy hover:underline">
        {linkLabel}
      </Link>
    </p>
  )
}

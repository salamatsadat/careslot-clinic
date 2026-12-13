import { Link } from 'react-router-dom'

export default function EmptyState({ title, text, linkTo, linkText }) {
  return (
    <div className="panel text-center py-5">
      <h2 className="h4">{title}</h2>
      <p className="text-secondary">{text}</p>
      {linkTo && <Link to={linkTo} className="btn btn-brand">{linkText}</Link>}
    </div>
  )
}

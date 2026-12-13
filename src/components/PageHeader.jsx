export default function PageHeader({ title, subtitle }) {
  return (
    <header className="py-4 mb-4 border-bottom bg-white">
      <div className="container">
        <h1 className="h2 mb-1">{title}</h1>
        {subtitle && <p className="mb-0 text-secondary">{subtitle}</p>}
      </div>
    </header>
  )
}

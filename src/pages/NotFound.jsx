import EmptyState from '../components/EmptyState.jsx'

export default function NotFound() {
  return (
    <div className="container py-5">
      <EmptyState title="404 - Page not found" text="The page you are looking for does not exist." linkTo="/" linkText="Go to home page" />
    </div>
  )
}

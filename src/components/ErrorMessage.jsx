export default function ErrorMessage({ message }) {
  return (
    <div className="alert alert-danger my-4" role="alert">
      <strong>Could not load data.</strong> {message}. Please refresh the page and try again.
    </div>
  )
}

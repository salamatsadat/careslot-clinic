export default function Loader({ text = 'Loading...' }) {
  return (
    <div className="text-center py-5" role="status" aria-live="polite">
      <div className="spinner-border text-brand" aria-hidden="true"></div>
      <p className="mt-3 mb-0">{text}</p>
    </div>
  )
}

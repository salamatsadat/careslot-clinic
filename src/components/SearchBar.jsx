export default function SearchBar({ value, onChange }) {
  return (
    <div>
      <label htmlFor="search" className="form-label fw-semibold">Search by doctor name</label>
      <input id="search" type="search" className="form-control" placeholder="e.g. Ayesha"
        value={value} onChange={(e) => onChange(e.target.value)} />
    </div>
  )
}

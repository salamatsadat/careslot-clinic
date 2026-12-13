export default function SpecialtyFilter({ specialties, value, onChange }) {
  return (
    <div>
      <label htmlFor="specialty" className="form-label fw-semibold">Specialty</label>
      <select id="specialty" className="form-select" value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="All">All specialties</option>
        {specialties.map((s) => <option key={s} value={s}>{s}</option>)}
      </select>
    </div>
  )
}

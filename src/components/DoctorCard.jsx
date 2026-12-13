import { Link } from 'react-router-dom'
import Avatar from './Avatar.jsx'

export default function DoctorCard({ doctor }) {
  return (
    <article className="doctor-card p-3 d-flex flex-column">
      <div className="d-flex gap-3 align-items-center mb-3">
        <Avatar name={doctor.name} />
        <div>
          <h3 className="h5 mb-1">{doctor.name}</h3>
          <span className="chip">{doctor.specialty}</span>
        </div>
      </div>
      <p className="mb-1">{doctor.experience} years experience</p>
      <p className="mb-1">Available: {doctor.days.join(', ')}</p>
      <p className="fw-semibold mb-3">Fee: Rs. {doctor.fee}</p>
      <div className="mt-auto d-flex gap-2">
        <Link to={`/doctors/${doctor.id}`} className="btn btn-outline-brand btn-sm">View profile</Link>
        <Link to={`/book/${doctor.id}`} className="btn btn-brand btn-sm">Book now</Link>
      </div>
    </article>
  )
}

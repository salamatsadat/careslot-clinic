import { useParams, Link } from 'react-router-dom'
import useFetch from '../hooks/useFetch.js'
import PageHeader from '../components/PageHeader.jsx'
import Avatar from '../components/Avatar.jsx'
import Loader from '../components/Loader.jsx'
import ErrorMessage from '../components/ErrorMessage.jsx'
import EmptyState from '../components/EmptyState.jsx'

export default function DoctorProfile() {
  const { id } = useParams()
  const { data: doctors, loading, error } = useFetch(import.meta.env.BASE_URL + 'data/doctors.json')

  if (loading) return <Loader text="Loading profile..." />
  if (error) return <div className="container"><ErrorMessage message={error} /></div>

  const doctor = doctors.find((d) => d.id === Number(id))
  if (!doctor) {
    return (
      <div className="container py-5">
        <EmptyState title="Doctor not found" text="This doctor does not exist." linkTo="/doctors" linkText="Back to doctors" />
      </div>
    )
  }

  return (
    <>
      <PageHeader title={doctor.name} subtitle={doctor.specialty} />
      <div className="container">
        <div className="panel">
          <div className="d-flex gap-3 align-items-center mb-3">
            <Avatar name={doctor.name} large />
            <div>
              <p className="mb-1">{doctor.experience} years of experience</p>
              <p className="mb-0 fw-semibold">Consultation fee: Rs. {doctor.fee}</p>
            </div>
          </div>
          <h2 className="h5">About</h2>
          <p>{doctor.about}</p>
          <h2 className="h5">Available days</h2>
          <p>{doctor.days.join(', ')}</p>
          <h2 className="h5">Time slots</h2>
          <ul className="list-inline">
            {doctor.slots.map((s) => <li key={s} className="list-inline-item chip">{s}</li>)}
          </ul>
          <div className="d-flex gap-2 mt-3">
            <Link to={`/book/${doctor.id}`} className="btn btn-brand">Book appointment</Link>
            <Link to="/doctors" className="btn btn-outline-brand">Back to doctors</Link>
          </div>
        </div>
      </div>
    </>
  )
}

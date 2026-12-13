import { useLocation } from 'react-router-dom'
import { useAppointments } from '../context/AppointmentContext.jsx'
import PageHeader from '../components/PageHeader.jsx'
import AppointmentCard from '../components/AppointmentCard.jsx'
import EmptyState from '../components/EmptyState.jsx'

export default function MyAppointments() {
  const { appointments, cancelAppointment } = useAppointments()
  const location = useLocation()

  const handleCancel = (id) => {
    if (window.confirm('Are you sure you want to cancel this appointment?')) cancelAppointment(id)
  }

  return (
    <>
      <PageHeader title="My appointments" subtitle="Your upcoming bookings are saved in this browser." />
      <div className="container">
        {location.state?.booked && (
          <div className="alert alert-success" role="status">Your appointment has been confirmed.</div>
        )}
        {appointments.length === 0 ? (
          <EmptyState title="No appointments yet" text="Find a doctor and book your first slot." linkTo="/doctors" linkText="Find a doctor" />
        ) : (
          <div className="d-grid gap-3">
            {appointments.map((a) => (
              <AppointmentCard key={a.id} appointment={a} onCancel={handleCancel} />
            ))}
          </div>
        )}
      </div>
    </>
  )
}

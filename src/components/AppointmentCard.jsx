export default function AppointmentCard({ appointment, onCancel }) {
  return (
    <article className="appt-card d-flex flex-column flex-md-row justify-content-between gap-3">
      <div>
        <h3 className="h5 mb-1">{appointment.doctorName}</h3>
        <span className="chip mb-2">{appointment.specialty}</span>
        <p className="mb-0 mt-2">Date: <strong>{appointment.date}</strong> at <strong>{appointment.time}</strong></p>
        <p className="mb-0">Patient: {appointment.patientName}</p>
        <p className="mb-0 text-secondary">Reason: {appointment.reason}</p>
      </div>
      <div className="align-self-md-center">
        <button className="btn btn-outline-danger" onClick={() => onCancel(appointment.id)}>
          Cancel appointment
        </button>
      </div>
    </article>
  )
}

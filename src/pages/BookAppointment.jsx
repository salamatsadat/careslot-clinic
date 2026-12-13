import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import useFetch from '../hooks/useFetch.js'
import { useAppointments } from '../context/AppointmentContext.jsx'
import PageHeader from '../components/PageHeader.jsx'
import SlotPicker from '../components/SlotPicker.jsx'
import Loader from '../components/Loader.jsx'
import ErrorMessage from '../components/ErrorMessage.jsx'
import EmptyState from '../components/EmptyState.jsx'

const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

function todayString() {
  const d = new Date()
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${d.getFullYear()}-${month}-${day}`
}

export default function BookAppointment() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addAppointment, isSlotTaken } = useAppointments()
  const { data: doctors, loading, error } = useFetch(import.meta.env.BASE_URL + 'data/doctors.json')

  // controlled form state
  const [form, setForm] = useState({ patientName: '', email: '', phone: '', date: '', time: '', reason: '' })
  const [errors, setErrors] = useState({})

  if (loading) return <Loader text="Loading booking form..." />
  if (error) return <div className="container"><ErrorMessage message={error} /></div>

  const doctor = doctors.find((d) => d.id === Number(id))
  if (!doctor) {
    return (
      <div className="container py-5">
        <EmptyState title="Doctor not found" text="Please choose a doctor first." linkTo="/doctors" linkText="See doctors" />
      </div>
    )
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: '' }))
  }

  function validate() {
    const e = {}
    if (form.patientName.trim().length < 3) e.patientName = 'Enter your full name (at least 3 letters).'
    else if (!/^[A-Za-z .'-]+$/.test(form.patientName.trim())) e.patientName = 'Name can only contain letters and spaces.'

    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Enter a valid email address, e.g. test@example.com.'

    if (!/^03\d{9}$/.test(form.phone)) e.phone = 'Enter a dummy phone number like 03001234567 (11 digits).'

    if (!form.date) e.date = 'Choose a date.'
    else if (form.date < todayString()) e.date = 'Date cannot be in the past.'
    else {
      const dayName = DAY_NAMES[new Date(form.date + 'T00:00:00').getDay()]
      if (!doctor.days.includes(dayName)) e.date = `${doctor.name} is not available on ${dayName}. Choose: ${doctor.days.join(', ')}.`
    }

    if (!form.time) e.time = 'Choose a time slot.'
    else if (isSlotTaken(doctor.id, form.date, form.time)) e.time = 'This slot is already booked. Choose another.'

    if (form.reason.trim().length < 5) e.reason = 'Tell us the reason for your visit (at least 5 characters).'
    return e
  }

  const handleSubmit = (ev) => {
    ev.preventDefault()
    const found = validate()
    setErrors(found)
    if (Object.keys(found).length > 0) return
    addAppointment({
      doctorId: doctor.id,
      doctorName: doctor.name,
      specialty: doctor.specialty,
      patientName: form.patientName.trim(),
      email: form.email,
      phone: form.phone,
      date: form.date,
      time: form.time,
      reason: form.reason.trim(),
    })
    navigate('/my-appointments', { state: { booked: true } })
  }

  const err = (name) => (errors[name] ? <div className="invalid-feedback d-block" id={name + '-err'}>{errors[name]}</div> : null)
  const cls = (name) => 'form-control' + (errors[name] ? ' is-invalid' : '')

  return (
    <>
      <PageHeader title={`Book with ${doctor.name}`} subtitle={`${doctor.specialty} | Fee: Rs. ${doctor.fee} | Days: ${doctor.days.join(', ')}`} />
      <div className="container">
        <form className="panel" onSubmit={handleSubmit} noValidate>
          <p className="text-secondary">Demo site: please use dummy details only. Do not enter real personal data.</p>
          <div className="row g-3">
            <div className="col-md-6">
              <label htmlFor="patientName" className="form-label">Full name</label>
              <input id="patientName" name="patientName" className={cls('patientName')} value={form.patientName}
                onChange={handleChange} aria-describedby="patientName-err" />
              {err('patientName')}
            </div>
            <div className="col-md-6">
              <label htmlFor="email" className="form-label">Email</label>
              <input id="email" name="email" type="email" className={cls('email')} value={form.email}
                onChange={handleChange} aria-describedby="email-err" />
              {err('email')}
            </div>
            <div className="col-md-6">
              <label htmlFor="phone" className="form-label">Phone (dummy)</label>
              <input id="phone" name="phone" className={cls('phone')} value={form.phone} maxLength={11}
                onChange={handleChange} aria-describedby="phone-err" />
              {err('phone')}
            </div>
            <div className="col-md-6">
              <label htmlFor="date" className="form-label">Appointment date</label>
              <input id="date" name="date" type="date" min={todayString()} className={cls('date')} value={form.date}
                onChange={handleChange} aria-describedby="date-err" />
              {err('date')}
            </div>
            <div className="col-12">
              <span className="form-label d-block">Time slot</span>
              <SlotPicker slots={doctor.slots} selected={form.time}
                isTaken={(slot) => isSlotTaken(doctor.id, form.date, slot)}
                onSelect={(slot) => { setForm((p) => ({ ...p, time: slot })); setErrors((p) => ({ ...p, time: '' })) }} />
              {err('time')}
            </div>
            <div className="col-12">
              <label htmlFor="reason" className="form-label">Reason for visit</label>
              <textarea id="reason" name="reason" rows="3" className={cls('reason')} value={form.reason}
                onChange={handleChange} aria-describedby="reason-err" />
              {err('reason')}
            </div>
          </div>
          <button type="submit" className="btn btn-brand btn-lg mt-4">Confirm appointment</button>
        </form>
      </div>
    </>
  )
}

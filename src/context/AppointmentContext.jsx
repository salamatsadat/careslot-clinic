import { createContext, useContext, useState, useEffect } from 'react'

const AppointmentContext = createContext(null)
const STORAGE_KEY = 'careslot_appointments'

function loadSaved() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : []
  } catch {
    return []
  }
}

// Global state: all appointments booked by the patient
export function AppointmentProvider({ children }) {
  const [appointments, setAppointments] = useState(loadSaved)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(appointments))
    } catch { /* storage may be blocked, ignore */ }
  }, [appointments])

  const addAppointment = (appt) => {
    setAppointments((prev) => [...prev, { ...appt, id: Date.now() }])
  }

  const cancelAppointment = (id) => {
    setAppointments((prev) => prev.filter((a) => a.id !== id))
  }

  const isSlotTaken = (doctorId, date, time) =>
    appointments.some((a) => a.doctorId === doctorId && a.date === date && a.time === time)

  return (
    <AppointmentContext.Provider value={{ appointments, addAppointment, cancelAppointment, isSlotTaken }}>
      {children}
    </AppointmentContext.Provider>
  )
}

export function useAppointments() {
  const ctx = useContext(AppointmentContext)
  if (!ctx) throw new Error('useAppointments must be used inside AppointmentProvider')
  return ctx
}

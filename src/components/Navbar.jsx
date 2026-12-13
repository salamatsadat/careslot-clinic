import { NavLink, Link } from 'react-router-dom'
import { useAppointments } from '../context/AppointmentContext.jsx'

export default function Navbar() {
  const { appointments } = useAppointments()
  return (
    <nav className="navbar navbar-expand-md site-nav" aria-label="Main navigation">
      <div className="container">
        <Link className="navbar-brand brand-mark" to="/">Care<span>Slot</span></Link>
        <button className="navbar-toggler border-light" type="button" data-bs-toggle="collapse"
          data-bs-target="#navMenu" aria-controls="navMenu" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon" style={{ filter: 'invert(1)' }}></span>
        </button>
        <div className="collapse navbar-collapse" id="navMenu">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item"><NavLink className="nav-link" to="/" end>Home</NavLink></li>
            <li className="nav-item"><NavLink className="nav-link" to="/doctors">Doctors</NavLink></li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/my-appointments">
                My Appointments <span className="badge badge-count rounded-pill">{appointments.length}</span>
              </NavLink>
            </li>
            <li className="nav-item"><NavLink className="nav-link" to="/contact">Contact</NavLink></li>
          </ul>
        </div>
      </div>
    </nav>
  )
}

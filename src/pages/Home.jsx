import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container">
          <div className="row align-items-center g-4">
            <div className="col-lg-7">
              <h1 className="display-5 mb-3">Book a doctor without waiting in a queue</h1>
              <p className="fs-5">Pick a doctor, choose a free time slot and get your appointment confirmed in under a minute.</p>
              <div className="d-flex flex-wrap gap-2">
                <Link to="/doctors" className="btn btn-lg btn-light">Find a doctor</Link>
                <Link to="/my-appointments" className="btn btn-lg btn-outline-light">My appointments</Link>
              </div>
            </div>
            <div className="col-lg-5">
              <div className="hero-card">
                <h2 className="h5 mb-3">How it works</h2>
                <ol>
                  <li>Search by name or filter by specialty.</li>
                  <li>Open the doctor's profile and check available days.</li>
                  <li>Choose a date and time, fill in your details.</li>
                  <li>Find or cancel your booking in My Appointments.</li>
                </ol>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container py-5" aria-labelledby="why">
        <h2 id="why" className="h3 mb-4">Why patients use CareSlot</h2>
        <div className="row g-4">
          <div className="col-md-4">
            <div className="panel h-100">
              <h3 className="h5">No more queues</h3>
              <p className="mb-0">See real time slots and reserve one from your phone or laptop.</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="panel h-100">
              <h3 className="h5">8 specialties</h3>
              <p className="mb-0">From general physicians to dentists, cardiologists and eye specialists.</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="panel h-100">
              <h3 className="h5">Easy cancellation</h3>
              <p className="mb-0">Plans changed? Cancel your appointment in one click.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

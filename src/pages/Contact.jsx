import PageHeader from '../components/PageHeader.jsx'

export default function Contact() {
  return (
    <>
      <PageHeader title="Contact and opening hours" subtitle="We are happy to help with any question." />
      <div className="container">
        <div className="row g-4">
          <div className="col-md-6">
            <section className="panel h-100">
              <h2 className="h5">Clinic details</h2>
              <p className="mb-1">CareSlot Clinic, Main Boulevard, Lahore (dummy address)</p>
              <p className="mb-1">Phone: 042-0000000 (dummy)</p>
              <p className="mb-0">Email: info@careslot.example</p>
            </section>
          </div>
          <div className="col-md-6">
            <section className="panel h-100">
              <h2 className="h5">Opening hours</h2>
              <table className="table table-sm mb-0">
                <caption className="visually-hidden">Clinic opening hours</caption>
                <tbody>
                  <tr><th scope="row">Monday - Friday</th><td>9:00 AM - 6:00 PM</td></tr>
                  <tr><th scope="row">Saturday</th><td>10:00 AM - 4:00 PM</td></tr>
                  <tr><th scope="row">Sunday</th><td>Closed</td></tr>
                </tbody>
              </table>
            </section>
          </div>
        </div>
      </div>
    </>
  )
}

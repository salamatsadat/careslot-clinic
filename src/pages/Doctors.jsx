import { useState } from 'react'
import useFetch from '../hooks/useFetch.js'
import PageHeader from '../components/PageHeader.jsx'
import DoctorCard from '../components/DoctorCard.jsx'
import SearchBar from '../components/SearchBar.jsx'
import SpecialtyFilter from '../components/SpecialtyFilter.jsx'
import Loader from '../components/Loader.jsx'
import ErrorMessage from '../components/ErrorMessage.jsx'
import EmptyState from '../components/EmptyState.jsx'

export default function Doctors() {
  const { data: doctors, loading, error } = useFetch(import.meta.env.BASE_URL + 'data/doctors.json')
  const [search, setSearch] = useState('')
  const [specialty, setSpecialty] = useState('All')

  let content
  if (loading) {
    content = <Loader text="Loading doctors..." />
  } else if (error) {
    content = <ErrorMessage message={error} />
  } else {
    const specialties = [...new Set(doctors.map((d) => d.specialty))]
    const filtered = doctors.filter(
      (d) =>
        d.name.toLowerCase().includes(search.toLowerCase()) &&
        (specialty === 'All' || d.specialty === specialty)
    )
    content = (
      <>
        <div className="row g-3 mb-4">
          <div className="col-md-6"><SearchBar value={search} onChange={setSearch} /></div>
          <div className="col-md-6">
            <SpecialtyFilter specialties={specialties} value={specialty} onChange={setSpecialty} />
          </div>
        </div>
        <p aria-live="polite" className="text-secondary">{filtered.length} doctor(s) found</p>
        {filtered.length === 0 ? (
          <EmptyState title="No doctors match your search" text="Try a different name or choose All specialties." />
        ) : (
          <div className="row g-4">
            {filtered.map((doc) => (
              <div className="col-sm-6 col-lg-4" key={doc.id}><DoctorCard doctor={doc} /></div>
            ))}
          </div>
        )}
      </>
    )
  }

  return (
    <>
      <PageHeader title="Our doctors" subtitle="Search by name or filter by specialty, then book a slot." />
      <div className="container">{content}</div>
    </>
  )
}

// Lets the patient choose one time slot. Taken slots are disabled.
export default function SlotPicker({ slots, selected, onSelect, isTaken }) {
  return (
    <div role="group" aria-label="Available time slots" className="d-flex flex-wrap gap-2">
      {slots.map((slot) => {
        const taken = isTaken(slot)
        return (
          <button key={slot} type="button" disabled={taken} aria-pressed={selected === slot}
            className={'btn btn-outline-secondary slot-btn' + (selected === slot ? ' selected' : '')}
            onClick={() => onSelect(slot)}>
            {slot}{taken ? ' (booked)' : ''}
          </button>
        )
      })}
    </div>
  )
}

// Shows the doctor's initials (no copyrighted photos needed)
export default function Avatar({ name, large = false }) {
  const initials = name.replace('Dr. ', '').split(' ').map((w) => w[0]).join('')
  return <div className={'avatar' + (large ? ' avatar-lg' : '')} aria-hidden="true">{initials}</div>
}

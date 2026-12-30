function Progress({ name, position, total }) {
  return (
    <div className="progress">
      <progress value={position} max={total} aria-label={name} />
      {name} {position} din {total}
    </div>
  )
}

export default Progress

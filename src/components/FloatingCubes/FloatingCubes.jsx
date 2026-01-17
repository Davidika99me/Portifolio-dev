import './FloatingCubes.css'

export default function FloatingCubes() {
  return (
    <div className="floating-cubes">
      {[...Array(8)].map((_, i) => (
        <span key={i} className={`cube cube-${i}`} />
      ))}
    </div>
  )
}

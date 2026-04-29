import { Link, useLocation } from "react-router-dom"

const NavLink = ({ to, label, active }) => (
  <Link
    to={to}
    style={{
      padding: '8px 18px',
      borderRadius: 10,
      fontSize: 14,
      fontWeight: 600,
      fontFamily: "'Space Mono', monospace",
      transition: 'all 0.2s ease',
      background: active ? 'rgba(108,99,255,0.2)' : 'transparent',
      color: active ? '#6c63ff' : '#9090aa',
      border: `1px solid ${active ? 'rgba(108,99,255,0.4)' : 'transparent'}`,
      textDecoration: 'none',
    }}
    onMouseEnter={e => { if (!active) 
      { e.currentTarget.style.background = 'rgba(108,99,255,0.1)'; e.currentTarget.style.color = '#f0f0f8' } }}
    onMouseLeave={e => { if (!active) { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#9090aa' } }}
  >
    {label}
  </Link>
)

const Navbar = () => {
  const location = useLocation()
  return (
    <nav style={{
      background: 'rgba(10,10,15,0.8)',
      backdropFilter: 'blur(20px)',
      borderBottom: '1px solid rgba(108,99,255,0.15)',
      position: 'sticky', top: 0, zIndex: 100,
    }}>
      <div style={{ maxWidth: 1400, margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 24px' }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
          <div style={{
            width: 36, height: 36,
            background: 'linear-gradient(135deg, #6c63ff, #ff6584)',
            borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18,
          }}></div>
          <span style={{
            fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 20, letterSpacing: '-0.5px',
            background: 'linear-gradient(90deg, #f0f0f8, #9090aa)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          }}>Search Media </span>
        </Link>
        <div style={{ display: 'flex', gap: 8 }}>
          <NavLink to="/" label="Search" active={location.pathname === '/'} />
          <NavLink to="/collection" label=" Collection" active={location.pathname === '/collection'} />
        </div>
      </div>
    </nav>
  )
}

export default Navbar
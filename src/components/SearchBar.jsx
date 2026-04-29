import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { setQuery } from '../redux/features/searchSlice'

const SearchBar = () => {
  const [text, setText] = useState('')
  const [focused, setFocused] = useState(false)
  const dispatch = useDispatch()

  const submitHandler = (e) => {
    e.preventDefault()
    if (!text.trim()) return
    dispatch(setQuery(text))
    setText('')
  }

  return (
    <div style={{ padding: '48px 24px 24px' }}>
      <div style={{ textAlign: 'center', marginBottom: 32 }}>
        <h1 style={{
          fontFamily: "'Syne', sans-serif", fontWeight: 800,
          fontSize: 'clamp(28px, 5vw, 52px)', letterSpacing: '-2px', lineHeight: 1.1,
          background: 'linear-gradient(135deg, #f0f0f8 0%, #6c63ff 50%, #ff6584 100%)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: 12,
        }}>Discover Any Media</h1>
        <p style={{ color: '#ff69b4', fontFamily: "'Space Mono', monospace", fontSize: 14, letterSpacing: '0.5px' }}>
          Photos,Videos,GIFs--all in one place
        </p>
      </div>

      <form onSubmit={submitHandler} style={{ maxWidth: 640, margin: '0 auto', position: 'relative' }}>
        <div style={{
          display: 'flex',
          background: 'rgba(22,22,31,0.9)',
          border: `1px solid ${focused ? 'rgba(108,99,255,0.6)' : 'rgba(108,99,255,0.2)'}`,
          borderRadius: 16, overflow: 'hidden',
          transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
          boxShadow: focused ? '0 0 0 3px rgba(108,99,255,0.15), 0 8px 32px rgba(0,0,0,0.3)' : '0 4px 16px rgba(0,0,0,0.2)',
        }}>
          <div style={{ padding: '0 18px', display: 'flex', alignItems: 'center', color: focused ? '#6c63ff' : '#9090aa', fontSize: 18, transition: 'color 0.2s' }}>
            🔍
          </div>
          <input
            className="search-input"
            value={text}
            onChange={e => setText(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            required
            style={{
              flex: 1, background: 'transparent', border: 'none', outline: 'none',
              color: '#f0f0f8', fontSize: 16, fontFamily: "'Syne', sans-serif",
              fontWeight: 500, padding: '16px 0',
            }}
            placeholder="Search photos, videos, GIFs..."
          />
          <button type="submit" style={{
            margin: 6, padding: '10px 24px',
            background: 'linear-gradient(135deg, #6c63ff, #8b85ff)',
            border: 'none', borderRadius: 12, color: '#fff',
            fontFamily: "'Space Mono', monospace", fontWeight: 700, fontSize: 13,
            cursor: 'pointer', letterSpacing: '0.5px',
            transition: 'transform 0.2s cubic-bezier(0.34,1.56,0.64,1)',
          }}
            onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
          >
            Search →
          </button>
        </div>
      </form>
    </div>
  )
}

export default SearchBar
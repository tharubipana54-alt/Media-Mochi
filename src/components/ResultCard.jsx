import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addCollection, addedToast } from '../redux/features/collectionSlice'

const ResultCard = ({ item, style }) => {
  const dispatch = useDispatch()
  const [hovered, setHovered] = useState(false)
  const [downloading, setDownloading] = useState(false)

  const addToCollection = () => {
    dispatch(addCollection(item))
    dispatch(addedToast())
  }

  const handleDownload = async (e) => {
    e.preventDefault(); e.stopPropagation()
    setDownloading(true)
    try {
      const res = await fetch(item.src)
      const blob = await res.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      const ext = item.type === 'video' ? 'mp4' : item.type === 'gif' ? 'gif' : 'jpg'
      a.download = `${(item.title || 'media').slice(0, 30).replace(/\s+/g, '-')}.${ext}`
      document.body.appendChild(a); a.click(); a.remove()
      window.URL.revokeObjectURL(url)
    } catch { window.open(item.src, '_blank') }
    finally { setDownloading(false) }
  }

  const typeColors = { photo: '#6c63ff', video: '#ff6584', gif: '#43e97b' }
  const typeColor = typeColors[item.type] || '#6c63ff'

  return (
    <div
      className="media-card card-reveal"
      style={{
        width: 240, height: 300, borderRadius: 16, overflow: 'hidden',
        position: 'relative', background: '#16161f',
        border: `1px solid ${hovered ? typeColor + '40' : 'rgba(255,255,255,0.06)'}`,
        cursor: 'pointer', ...style
      }}
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
    >

      {/* Media wrapped in <a> */}
      <a
        href={item.url}
        target="_blank"
        rel="noopener noreferrer"
        style={{ display: 'block', height: '100%' }}
      >
        {item.type === 'photo' && (
          <img style={{ width: '100%', height: '100%', objectFit: 'cover' }} src={item.src} alt={item.title} />
        )}
        {item.type === 'video' && (
          <video style={{ width: '100%', height: '100%', objectFit: 'cover' }} autoPlay loop muted src={item.src} />
        )}
        {item.type === 'gif' && (
          <img style={{ width: '100%', height: '100%', objectFit: 'cover' }} src={item.src} alt={item.title} />
        )}
      </a>

      {/* Type badge */}
      <div style={{
        position: 'absolute', top: 10, left: 10, padding: '3px 10px',
        background: typeColor + '22', border: `1px solid ${typeColor}60`,
        borderRadius: 99, color: typeColor, fontSize: 10,
        fontFamily: "'Space Mono',monospace", fontWeight: 700,
        letterSpacing: '1px', textTransform: 'uppercase',
        backdropFilter: 'blur(8px)'
      }}>
        {item.type}
      </div>

      {/* Overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: hovered
            ? 'linear-gradient(to top,rgba(10,10,15,0.95) 0%,rgba(10,10,15,0.4) 50%,transparent 100%)'
            : 'linear-gradient(to top,rgba(10,10,15,0.8) 0%,transparent 60%)',
          transition: 'background 0.3s',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
          padding: 14,
          pointerEvents: 'none' 
        }}
      >
        {/* Title link */}
        <a
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          style={{ textDecoration: 'none', pointerEvents: 'auto' }}
        >
          <p style={{
            color: '#f0f0f8',
            fontSize: 12,
            fontFamily: "'Syne',sans-serif",
            fontWeight: 600,
            lineHeight: 1.3,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            marginBottom: hovered ? 10 : 0,
            transition: 'margin 0.2s'
          }}>
            {item.title}
          </p>
        </a>

        {/* Buttons */}
        <div style={{ display: 'flex', gap: 6, pointerEvents: 'auto' }}>
          <button onClick={e => { e.preventDefault(); addToCollection() }}>+ SAVE</button>
          <button onClick={handleDownload} disabled={downloading}>
            {downloading ? '...' : '⬇ DL'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default ResultCard

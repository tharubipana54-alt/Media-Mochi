import { useSelector } from 'react-redux'
import ResultGrid from '../components/ResultGrid'
import SearchBar from '../components/SearchBar'
import Tabs from '../components/Tabs'

const HomePage = () => {
  const { query } = useSelector(s => s.search)
  return (
    <div style={{ minHeight: 'calc(100vh - 64px)', position: 'relative', zIndex: 1 }}>
      <SearchBar />
      {query !== '' ? <div><Tabs /><ResultGrid /></div> : (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '48px 24px', gap: 16 }}>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center' }}>
            {['🍀 Nature', '🌇 City', '🌸 Art', '🐾 Animals', '🐚 Ocean'].map(tag => (
              <span key={tag} style={{
                padding: '6px 16px',
                background: 'rgba(255,105,180,0.2)',
                border: '1px solid rgba(255,105,180,0.6)',
                borderRadius: 99,
                color: '#ffffff',
                fontSize: 13,
                fontFamily: "'Space Mono',monospace",
                cursor: 'pointer',
              }}>
                {tag}
              </span>
            ))}
          </div>
          <p style={{ color: '#ffffff', fontFamily: "'Space Mono',monospace", fontSize: 12 }}>Popular searches</p>
        </div>
      )}
    </div>
  )
}

export default HomePage
import { useDispatch, useSelector } from 'react-redux'
import { setActiveTabs } from '../redux/features/searchSlice'

const TAB_CONFIG = {
  photos: { emoji: '📷', label: 'Photos', color: '#6c63ff' },
  videos: { emoji: '🎬', label: 'Videos', color: '#ff6584' },
  gif:    { emoji: '😸', label: 'GIFs',   color: '#43e97b' },
}

const Tabs = () => {
  const dispatch = useDispatch()
  const activeTab = useSelector(state => state.search.activeTab)

  return (
    <div style={{ padding: '8px 24px 24px', display: 'flex', gap: 8, justifyContent: 'center' }}>
      {Object.entries(TAB_CONFIG).map(([tab, config]) => {
        const isActive = activeTab === tab
        return (
          <button key={tab} onClick={() => dispatch(setActiveTabs(tab))}
            style={{
              position: 'relative', padding: '10px 24px', borderRadius: 12,
              border: `1px solid ${isActive ? config.color + '60' : 'rgba(255,255,255,0.08)'}`,
              background: isActive ? config.color + '18' : 'rgba(22,22,31,0.6)',
              color: isActive ? config.color : '#9090aa',
              fontFamily: "'Space Mono', monospace", fontSize: 13, fontWeight: 700,
              cursor: 'pointer', letterSpacing: '0.5px',
              transition: 'all 0.2s cubic-bezier(0.34,1.56,0.64,1)',
              transform: isActive ? 'scale(1.05)' : 'scale(1)',
              display: 'flex', alignItems: 'center', gap: 6,
            }}>
            <span style={{ fontSize: 16 }}>{config.emoji}</span>
            {config.label.toUpperCase()}
            {isActive && (
              <span style={{
                position: 'absolute', bottom: -1, left: '50%', transform: 'translateX(-50%)',
                width: '60%', height: 2, background: config.color, borderRadius: 99,
              }} />
            )}
          </button>
        )
      })}
    </div>
  )
}

export default Tabs
import { useDispatch, useSelector } from 'react-redux'
import CollectionCard from '../components/CollectionCard'
import { clearCollection } from '../redux/features/collectionSlice'

const CollectionPage = () => {
  const collection = useSelector(state => state.collection.items)
  const dispatch = useDispatch()

  if (collection.length === 0) return (
    <div style={{ minHeight: 'calc(100vh - 64px)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 48, position: 'relative', zIndex: 1 }}>
      <div className="float-anim" style={{ fontSize: 80, marginBottom: 24 }}></div>
      <h2 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: 32, color: '#f0f0f8', marginBottom: 12, letterSpacing: '-1px' }}>Collection is empty</h2>
      <p style={{ color: '#9090aa', fontFamily: "'Space Mono',monospace", fontSize: 13 }}>Save photos, videos & GIFs from your searches</p>
    </div>
  )

  return (
    <div style={{ minHeight: 'calc(100vh - 64px)', padding: '32px 24px 48px', position: 'relative', zIndex: 1 }}>
      <div style={{ maxWidth: 1400, margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32, flexWrap: 'wrap', gap: 16 }}>
        <div>
          <h1 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: 32, letterSpacing: '-1px', background: 'linear-gradient(135deg, #f0f0f8, #9090aa)',
             WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Your Collection</h1>
          <p style={{ color: '#9090aa', fontFamily: "'Space Mono',monospace", fontSize: 12, marginTop: 4 }}>{collection.length} item{collection.length !== 1 ? 's' : ''} saved</p>
        </div>
        <button onClick={() => dispatch(clearCollection())}
          style={{ padding: '10px 24px', background: 'rgba(255,101,132,0.1)', border: '1px solid rgba(255,101,132,0.3)', borderRadius: 12, color: '#ff6584', 
          fontFamily: "'Space Mono',monospace", fontSize: 13, fontWeight: 700, cursor: 'pointer', letterSpacing: '0.5px' }}>
          ✕ Clear All
        </button>
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, justifyContent: 'center', maxWidth: 1400, margin: '0 auto' }}>
        {collection.map((item, idx) => <CollectionCard key={item.id || idx} item={item} style={{ animationDelay: `${idx * 0.04}s` }} />)}
      </div>
    </div>
  )
}

export default CollectionPage
import { useDispatch, useSelector } from 'react-redux'
import { fetchPhotos, fetchVideos, fetchGifs } from '../api/mediaApi'
import { setLoading, setError, setResults } from '../redux/features/searchSlice'
import { useEffect } from 'react'
import ResultCard from './ResultCard'

const ResultGrid = () => {
  const dispatch = useDispatch()
  const { query, activeTab, results, loading, error } = useSelector(s => s.search)

  useEffect(() => {
    if (!query) return
    const getData = async () => {
      try {
        dispatch(setLoading())
        let data = []
        if (activeTab === 'photos') {
          const r = await fetchPhotos(query)
          data = r.results.map(item => ({ 
            id: item.id, 
            type: 'photo', 
            title: item.alt_description || 'photo', 
            src: item.urls.regular,
            url: item.links.html 
          }))
        }
        if (activeTab === 'videos') {
          const r = await fetchVideos(query)
          data = r.videos.map(item => ({ 
            id: item.id, 
            type: 'video', 
            title: item.user.name || 'video', 
            src: item.video_files?.[0]?.link ?? '', 
            url: item.url 
          }))
        }
        if (activeTab === 'gif') {
          const r = await fetchGifs(query)
          const gifs = Array.isArray(r?.data?.data) ? r.data.data : Array.isArray(r?.data) ? r.data : []
          data = gifs.map(item => ({ 
            id: item.id, 
            type: 'gif', 
            title: item.title || 'gif', 
            src: item.media_formats?.gif?.url ?? item.images?.original?.url ?? '',
            url: item.url ?? '' 
          }))
        }
        dispatch(setResults(data))
      } catch (err) { dispatch(setError(err.message)) }
    }
    getData()
  }, [query, activeTab, dispatch])

  if (loading) return (
    <div style={{ display: 'flex', justifyContent: 'center', padding: '80px 0', gap: 8 }}>
      {[0,1,2].map(i => (
        <div key={i} className={`dot-${i+1}`} style={{ 
          width: 12, height: 12, borderRadius: '50%', 
          background: ['#6c63ff','#ff6584','#43e97b'][i] 
        }} />
      ))}
    </div>
  )

  if (error) return (
    <div style={{ textAlign: 'center', padding: '60px 0', color: '#ff6584' }}>
      <div style={{ fontSize: 48, marginBottom: 16 }}>⚠️</div>
      <p style={{ fontFamily: "'Space Mono',monospace", fontSize: 14 }}>Error: {error}</p>
    </div>
  )

  if (!results?.length && query) return (
    <div style={{ textAlign: 'center', padding: '60px 0', color: '#9090aa' }}>
      <div style={{ fontSize: 48, marginBottom: 16 }}>🔍</div>
      <p style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 20, marginBottom: 8 }}>No results found</p>
      <p style={{ fontFamily: "'Space Mono',monospace", fontSize: 12 }}>Try a different search term</p>
    </div>
  )

  return (
    <div style={{ padding: '0 24px 48px' }}>
      {results?.length > 0 && (
        <p style={{ color: '#9090aa', fontSize: 12, fontFamily: "'Space Mono',monospace", marginBottom: 20, letterSpacing: '0.5px', textAlign: 'center' }}>
          {results.length} results for <span style={{ color: '#6c63ff' }}>"{query}"</span>
        </p>
      )}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, justifyContent: 'center', maxWidth: 1400, margin: '0 auto' }}>
        {results?.map((item, idx) => (
          <div key={item.id || idx}>
            <ResultCard 
              item={item} 
              style={{ animationDelay: `${idx * 0.04}s` }} 
            />
          </div>
        ))}
      </div>
    </div>
  )
}

export default ResultGrid

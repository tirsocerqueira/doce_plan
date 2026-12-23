import { HashRouter, Navigate, Route, Routes, useParams } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Calendar from './pages/Calendar'
import MapPage from './pages/Map'
import DestinationDetail from './pages/DestinationDetail'
import Memories from './pages/Memories'
import Postcards from './pages/Postcards'
import Rules from './pages/Rules'
import { useMemories } from './hooks/useMemories'
import { resolveDestinationId } from './data/destinations'

function MemoryRedirect() {
  const { id } = useParams()
  return <Navigate to={id ? `/destination/${encodeURIComponent(resolveDestinationId(id))}#recuerdo` : '/memories'} replace />
}

export default function App() {
  const { memories, update } = useMemories()
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home memories={memories} />} />
          <Route path="/calendar" element={<Calendar memories={memories} />} />
          <Route path="/map" element={<MapPage memories={memories} />} />
          <Route path="/destination/:id" element={<DestinationDetail memories={memories} update={update} />} />
          <Route path="/passport" element={<Navigate to="/memories" replace />} />
          <Route path="/memories" element={<Memories memories={memories} />} />
          <Route path="/postales" element={<Postcards memories={memories} />} />
          <Route path="/memories/:id" element={<MemoryRedirect />} />
          <Route path="/rules" element={<Rules />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </HashRouter>
  )
}

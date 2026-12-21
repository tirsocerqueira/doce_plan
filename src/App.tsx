import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Calendar from './pages/Calendar'
import MapPage from './pages/Map'
import DestinationDetail from './pages/DestinationDetail'
import Passport from './pages/Passport'
import Memories from './pages/Memories'
import Settings from './pages/Settings'
import Rules from './pages/Rules'
import { useMemories } from './hooks/useMemories'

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
          <Route path="/passport" element={<Passport memories={memories} />} />
          <Route path="/memories" element={<Memories memories={memories} update={update} />} />
          <Route path="/rules" element={<Rules />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </HashRouter>
  )
}

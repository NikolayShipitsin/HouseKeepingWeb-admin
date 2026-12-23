import { Navigate, Outlet, Route, Routes } from 'react-router'
import { AdminArea } from './admin/AdminArea.tsx'
import { Places } from './places/Places.tsx'
import { Login } from './session/Login.tsx'
import { Register } from './session/Register.tsx'
import { useSession } from './session/session.ts'

const Guests = () => (useSession() ? <Navigate to="/" replace /> : <Outlet />)
const SignedIn = () => (useSession() ? <Outlet /> : <Navigate to="/login" replace />)

/** Разделы открываются только после выбора отеля */
function HotelChosen() {
  const session = useSession()
  return session?.chosen && session.companyId ? <Outlet /> : <Navigate to="/places" replace />
}

export const App = () => (
  <Routes>
    <Route element={<Guests />}>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
    </Route>
    <Route element={<SignedIn />}>
      <Route path="/places" element={<Places />} />
      <Route element={<HotelChosen />}>
        <Route path="/*" element={<AdminArea />} />
      </Route>
    </Route>
  </Routes>
)

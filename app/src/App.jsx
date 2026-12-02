import { Navigate, Route, Routes } from 'react-router-dom'
import TodosPage from './pages/TodosPage.jsx'
import SignInPage from './pages/SignInPage.jsx'
import SignUpPage from './pages/SignUpPage.jsx'
import { useUser } from './lib/auth.jsx'

// One page per address:
//   /          the todo list (only when signed in)
//   /signin    sign in        (only when signed out)
//   /signup    create account (only when signed out)

function Checking() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100">
      <p className="text-slate-500">Loading…</p>
    </main>
  )
}

function RequireUser({ children }) {
  const user = useUser()
  if (user === undefined) return <Checking />
  if (!user) return <Navigate to="/signin" replace />
  return children
}

function RequireGuest({ children }) {
  const user = useUser()
  if (user === undefined) return <Checking />
  if (user) return <Navigate to="/" replace />
  return children
}

export default function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <RequireUser>
            <TodosPage />
          </RequireUser>
        }
      />
      <Route
        path="/signin"
        element={
          <RequireGuest>
            <SignInPage />
          </RequireGuest>
        }
      />
      <Route
        path="/signup"
        element={
          <RequireGuest>
            <SignUpPage />
          </RequireGuest>
        }
      />
    </Routes>
  )
}

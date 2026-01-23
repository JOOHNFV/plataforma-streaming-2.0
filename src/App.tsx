import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { AuthProvider } from '@/contexts/auth-context'
import { PreferencesProvider } from '@/contexts/preferences-context'
import HomePage from '@/pages/HomePage'
import MyListsPage from '@/pages/MyListsPage'
import AdminPage from '@/pages/AdminPage'

function App() {
  return (
    <PreferencesProvider>
      <AuthProvider>
        <Router>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/my-lists" element={<MyListsPage />} />
            <Route path="/admin" element={<AdminPage />} />
          </Routes>
        </Router>
      </AuthProvider>
    </PreferencesProvider>
  )
}

export default App

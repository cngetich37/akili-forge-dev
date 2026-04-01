import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Layout } from './components/Layout'
import LandingPage from './pages/LandingPage'
import Dashboard from './pages/Dashboard'
import AppLibrary from './pages/AppLibrary'
import DevToolsDirectory from './pages/DevToolsDirectory'
import JobsBoard from './pages/JobsBoard'
import Pricing from './pages/Pricing'
import Profile from './pages/Profile'
import PrivacyPolicy from './pages/PrivacyPolicy'
import TermsOfService from './pages/TermsOfService'
import Schedule from './pages/Schedule'
import NewProject from './pages/NewProject'
import { Toaster } from 'sonner'
import './globals.css'

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/app-library" element={<AppLibrary />} />
          <Route path="/dev-tools" element={<DevToolsDirectory />} />
          <Route path="/jobs" element={<JobsBoard />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-of-service" element={<TermsOfService />} />
          <Route path="/schedule" element={<Schedule />} />
          <Route path="/new-project" element={<NewProject />} />
        </Routes>
        <Toaster position="top-center" expand={false} richColors />
      </Layout>
    </Router>
  )
}

export default App
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Login } from './pages/public/Login'
import { Dashboard } from './pages/dashboard/Dashboard'
import { Events } from './pages/dashboard/Events'
import { CreateEvent } from './pages/dashboard/CreateEvent'
import { EventDetail } from './pages/dashboard/EventDetail'
import { NewRegistration } from './pages/dashboard/NewRegistration'
import { EditRegistration } from './pages/dashboard/EditRegistration'
import { SearchRegistrations } from './pages/dashboard/SearchRegistrations'
import { EditEvent } from './pages/dashboard/EditEvent'
import { EventSetupPayment } from './pages/dashboard/EventSetupPayment'
import { EventSetupForm } from './pages/dashboard/EventSetupForm'
import { EventSetupPage } from './pages/dashboard/EventSetupPage'
import { EventPublic } from './pages/public/EventPublic'
import { PublicRegistration } from './pages/public/PublicRegistration'
import { PixPayment } from './pages/public/PixPayment'
import { PublicFeedback } from './pages/public/PublicFeedback'
import { EventFeedback } from './pages/dashboard/EventFeedback'
import { EventVolunteers } from './pages/dashboard/EventVolunteers'
import { Wallet } from './pages/dashboard/Wallet'
import { Settings } from './pages/dashboard/Settings'
import { AdminPayouts } from './pages/admin/AdminPayouts'
import { ProtectedRoute } from './components/ProtectedRoute'
import { LandingPage } from './pages/public/LandingPage'
import { PrivacyPolicy } from './pages/public/PrivacyPolicy'
import { EventsList } from './checkin/pages/EventsList'
import { EventCheckin } from './checkin/pages/EventCheckin'
import { SearchCheckin } from './checkin/pages/SearchCheckin'
import { QrScanner } from './checkin/pages/QrScanner'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/privacidade" element={<PrivacyPolicy />} />
        <Route path="/register" element={<Navigate to="/login" replace />} />
        <Route path="/evento/:slug" element={<EventPublic />} />
        <Route path="/evento/:slug/inscricao" element={<PublicRegistration />} />
        <Route path="/evento/:slug/pagamento-pix" element={<PixPayment />} />
        <Route path="/evento/:slug/avaliacao" element={<PublicFeedback />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/eventos"
          element={
            <ProtectedRoute>
              <Events />
            </ProtectedRoute>
          }
        />
        <Route
          path="/events/new"
          element={
            <ProtectedRoute>
              <CreateEvent />
            </ProtectedRoute>
          }
        />
        <Route
          path="/events/:id/edit"
          element={
            <ProtectedRoute>
              <EditEvent />
            </ProtectedRoute>
          }
        />
        <Route
          path="/events/:id/setup/payment"
          element={
            <ProtectedRoute>
              <EventSetupPayment />
            </ProtectedRoute>
          }
        />
        <Route
          path="/events/:id/setup/form"
          element={
            <ProtectedRoute>
              <EventSetupForm />
            </ProtectedRoute>
          }
        />
        <Route
          path="/events/:id/setup/page"
          element={
            <ProtectedRoute>
              <EventSetupPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/events/:id"
          element={
            <ProtectedRoute>
              <EventDetail />
            </ProtectedRoute>
          }
        />
        <Route
          path="/events/:id/avaliacao"
          element={
            <ProtectedRoute>
              <EventFeedback />
            </ProtectedRoute>
          }
        />
        <Route
          path="/events/:id/equipe"
          element={
            <ProtectedRoute>
              <EventVolunteers />
            </ProtectedRoute>
          }
        />
        <Route
          path="/events/:id/registrations/new"
          element={
            <ProtectedRoute>
              <NewRegistration />
            </ProtectedRoute>
          }
        />
        <Route
          path="/events/:id/registrations/:regId/edit"
          element={
            <ProtectedRoute>
              <EditRegistration />
            </ProtectedRoute>
          }
        />
        <Route
          path="/buscar-inscricoes"
          element={
            <ProtectedRoute>
              <SearchRegistrations />
            </ProtectedRoute>
          }
        />
        <Route
          path="/financeiro"
          element={
            <ProtectedRoute>
              <Wallet />
            </ProtectedRoute>
          }
        />
        <Route
          path="/configuracoes"
          element={
            <ProtectedRoute>
              <Settings />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/saques"
          element={
            <ProtectedRoute>
              <AdminPayouts />
            </ProtectedRoute>
          }
        />

        {/* App mobile de credenciamento (voluntários) */}
        <Route path="/app" element={<Navigate to="/app/eventos" replace />} />
        <Route
          path="/app/eventos"
          element={
            <ProtectedRoute>
              <EventsList />
            </ProtectedRoute>
          }
        />
        <Route
          path="/app/evento/:id"
          element={
            <ProtectedRoute>
              <EventCheckin />
            </ProtectedRoute>
          }
        />
        <Route
          path="/app/evento/:id/pesquisar"
          element={
            <ProtectedRoute>
              <SearchCheckin />
            </ProtectedRoute>
          }
        />
        <Route
          path="/app/evento/:id/qrcode"
          element={
            <ProtectedRoute>
              <QrScanner />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  )
}

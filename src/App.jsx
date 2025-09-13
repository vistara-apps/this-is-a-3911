import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { AppProvider } from './contexts/AppContext'
import AppShell from './components/layout/AppShell'
import HomePage from './pages/HomePage'
import SubscriptionsPage from './pages/SubscriptionsPage'
import SuppliersPage from './pages/SuppliersPage'
import AccountPage from './pages/AccountPage'
import BoxDetailsPage from './pages/BoxDetailsPage'

function App() {
  return (
    <AppProvider>
      <AppShell>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/subscriptions" element={<SubscriptionsPage />} />
          <Route path="/suppliers" element={<SuppliersPage />} />
          <Route path="/account" element={<AccountPage />} />
          <Route path="/box/:boxId" element={<BoxDetailsPage />} />
        </Routes>
      </AppShell>
    </AppProvider>
  )
}

export default App
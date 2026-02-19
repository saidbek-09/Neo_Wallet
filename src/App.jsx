import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import LoginPage from './pages/LoginPage.jsx'
import RegisterPage from './pages/RegisterPage.jsx'
import DashboardPage from './pages/DashboardPage.jsx'
import TransferPage from './pages/TransferPage.jsx'
import AdminAnalyticsPage from './pages/AdminAnalyticsPage.jsx'
import AdminUsersPage from './pages/AdminUsersPage.jsx'
import TransactionsPage from './pages/TransactionsPage.jsx' 
import SettingsPage from './pages/SettingsPage.jsx'   
import ProfilePage from './pages/ProfilePage.jsx'
import CardsPage from './pages/CardsPage.jsx'
import NotificationsPage from './pages/NotificationsPage.jsx'
import GoalsPage from './pages/GoalsPage.jsx'
import BudgetPage from './pages/Budget.jsx'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        
        {/* Auth routes */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        
        {/* Main app routes */}
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/transfer" element={<TransferPage />} />
        <Route path="/transactions" element={<TransactionsPage />} />
        <Route path="/cards" element={<CardsPage />} />
        <Route path="/notifications" element={<NotificationsPage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path='/goals' element={<GoalsPage />} />
        <Route path='/budget' element={<BudgetPage />} />
        
        {/* Admin routes */}
        <Route path="/admin" element={<AdminAnalyticsPage />} />
        <Route path="/admin/users" element={<AdminUsersPage />} />
      </Routes>
    </BrowserRouter>
  )
}
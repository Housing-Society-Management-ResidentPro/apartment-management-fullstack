import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import React from 'react';

// Auth Pages
import LoginPage from './pages/auth/LoginPage';
import RegistrationPage from './pages/auth/RegistrationPage';
import ForgotPasswordPage from './pages/auth/ForgotPasswordPage';

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminComplaintsPage from './pages/admin/AdminComplaintsPage';
import BudgetToolsPage from './pages/admin/BudgetToolsPage';
import AdminFeedbackPage from './pages/admin/AdminFeedbackPage';
import AdminExpenseTrendsPage from './pages/admin/ExpenseTrendsPage';
import AdminVisitorLogsPage from './pages/admin/AdminVisitorLogsPage';

// Resident Dashboard Pages
import HomePage from './pages/dashboard/HomePage';
import AmenitiesPage from './pages/dashboard/AmenitiesPage';
import FeedbackPage from './pages/dashboard/FeedbackPage';
import SettingsPage from './pages/settings/SettingsPage';

import SecurityPage from './pages/dashboard/SecurityPage';
import NotificationsPage from './pages/NotificationsPage';

// Other Modules
import BillingPage from './pages/billing/BillingPage';
import CardPaymentPage from './pages/billing/payments/CardPaymentPage';
import GPayPaymentPage from './pages/billing/payments/GPayPaymentPage';
import UPIPaymentPage from './pages/billing/payments/UPIPaymentPage';

// Website Pages
import LandingPage from './pages/LandingPage';

// Layout
import DashboardLayout from './components/layout/DashboardLayout';

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Website Routes */}
        <Route path="/" element={<LandingPage />} />

        {/* Auth Routes */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegistrationPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />

        {/* Resident Portal Routes */}
        <Route path="/dashboard" element={<DashboardLayout userRole="Resident"><HomePage /></DashboardLayout>} />
        <Route path="/amenities" element={<DashboardLayout userRole="Resident"><AmenitiesPage /></DashboardLayout>} />
        <Route path="/billing" element={<DashboardLayout userRole="Resident"><BillingPage /></DashboardLayout>} />
        <Route path="/billing/card-payment" element={<CardPaymentPage />} />
        <Route path="/billing/gpay-payment" element={<GPayPaymentPage />} />
        <Route path="/billing/upi-payment" element={<UPIPaymentPage />} />
        <Route path="/feedback" element={<DashboardLayout userRole="Resident"><FeedbackPage /></DashboardLayout>} />
        <Route path="/settings" element={<DashboardLayout userRole="Resident"><SettingsPage userRole="Resident" /></DashboardLayout>} />
        <Route path="/notifications" element={<DashboardLayout userRole="Resident"><NotificationsPage userRole="Resident" /></DashboardLayout>} />

        <Route path="/profile" element={<DashboardLayout userRole="Resident"><HomePage /></DashboardLayout>} />

        {/* Staff/Admin Portals */}
        <Route path="/admin" element={<DashboardLayout userRole="Admin"><AdminDashboard /></DashboardLayout>} />
        <Route path="/admin/complaints" element={<DashboardLayout userRole="Admin"><AdminComplaintsPage /></DashboardLayout>} />
        <Route path="/admin/notifications" element={<DashboardLayout userRole="Admin"><NotificationsPage userRole="Admin" /></DashboardLayout>} />
        <Route path="/admin/expenses" element={<DashboardLayout userRole="Admin"><AdminExpenseTrendsPage /></DashboardLayout>} />
        <Route path="/admin/budget" element={<DashboardLayout userRole="Admin"><BudgetToolsPage /></DashboardLayout>} />
        <Route path="/admin/feedback" element={<DashboardLayout userRole="Admin"><AdminFeedbackPage /></DashboardLayout>} />
        <Route path="/admin/visitors" element={<DashboardLayout userRole="Admin"><AdminVisitorLogsPage /></DashboardLayout>} />
        <Route path="/admin/settings" element={<DashboardLayout userRole="Admin"><SettingsPage userRole="Admin" /></DashboardLayout>} />

        <Route path="/security" element={<DashboardLayout userRole="Security"><SecurityPage /></DashboardLayout>} />
        <Route path="/security/notifications" element={<DashboardLayout userRole="Security"><NotificationsPage userRole="Security" /></DashboardLayout>} />
        <Route path="/security/settings" element={<DashboardLayout userRole="Security"><SettingsPage userRole="Security" /></DashboardLayout>} />
      </Routes>
    </Router>
  );
}

export default App;

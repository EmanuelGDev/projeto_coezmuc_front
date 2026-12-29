import { BrowserRouter, Routes, Route } from "react-router-dom"
import { AuthProvider } from "./contexts/Context"
import Login from "./pages/Auth/Login"
import Register from "./pages/Auth/Register"
import { Toaster } from "sonner"
import SubscriptionPage from "./pages/Subscription/SubscriptionPage"
import { HomePage } from "./pages/Home/HomePage"
import { PrivateTokenRoute } from "./contexts/PrivateTokenRoute"
import { PrivateAdminRoute } from "./contexts/PrivateAdminRoute"
import AdminPage from "./pages/Admin/AdminPage"
import FinancePage from "./pages/Admin/FinancePage"
import MySubscriptionsPage from "./pages/MySubscriptions/MySubscriptionsPage"
import ForgotPassword from "./pages/Auth/ForgotPassword"
import ResetPassword from "./pages/Auth/ResetPassword"
import PrivacyPolicyPage from "./pages/PrivacyPolicy/PrivacyPolicyPage"
import ShirtOrderPage from "./pages/Shirt/ShirtOrderPage"





function App() {
  return (
    <BrowserRouter>
      <Toaster />
      <AuthProvider>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/auth/login" element={<Login />} />
          <Route path="/auth/register" element={<Register />} />

          <Route path="/admin" element={<PrivateAdminRoute><PrivateTokenRoute><AdminPage /></PrivateTokenRoute></PrivateAdminRoute>} />
          {<Route path="/admin/financeiro" element={<PrivateAdminRoute><PrivateTokenRoute><FinancePage /></PrivateTokenRoute></PrivateAdminRoute>} />}
          <Route path="/subscription/*" element={<PrivateTokenRoute><SubscriptionPage /></PrivateTokenRoute>} />
          <Route path="/my-subscriptions" element={<PrivateTokenRoute><MySubscriptionsPage /></PrivateTokenRoute>} />
          <Route path="/shirt" element={<PrivateTokenRoute><ShirtOrderPage /></PrivateTokenRoute>} />
          <Route path="*" element={<h1>404 - Not Found</h1>} />
          <Route path="/auth/forgot-password" element={<ForgotPassword />} />
          <Route path="/auth/reset-password" element={<ResetPassword />} />
          <Route path="/privacidade" element={<PrivacyPolicyPage />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App


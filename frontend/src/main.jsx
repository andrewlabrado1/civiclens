import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {BrowserRouter, Routes, Route} from "react-router"
import './index.css'
import App from './App.jsx'
import IssueDetail from "./pages/IssueDetail.jsx"
import LoginPage from './pages/LoginPage.jsx'
import RegisterPage from './pages/RegisterPage.jsx'
import ReportPage from './pages/ReportPage.jsx'
import AuthProvider from './context/auth.Provider.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* community dash */}
          <Route path='/' element={<App />}/>
          {/* Individual Issue */}
          <Route path='/issues/:id' element={<IssueDetail />}/>
          {/* Login page */}
          <Route path='/login' element={<LoginPage />}/>
          {/* Registration page */}
          <Route path='/register' element={<RegisterPage />}/>
          {/* issue protected reportiong page */}
          <Route path='/report' element={<ProtectedRoute><ReportPage /></ProtectedRoute>}/>
        </Routes>

      </AuthProvider>

    </BrowserRouter>
  </StrictMode>,
)

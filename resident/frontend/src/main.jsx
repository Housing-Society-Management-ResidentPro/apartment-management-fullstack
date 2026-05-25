import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { ThemeProvider } from './context/ThemeContext'
import { NotificationProvider } from './context/NotificationContext'
import { ComplaintProvider } from './context/ComplaintContext'
import { FeedbackProvider } from './context/FeedbackContext'
import { BillingProvider } from './context/BillingContext'
import { VisitorProvider } from './context/VisitorContext'
import { AmenityProvider } from './context/AmenityContext'
import { UserProvider } from './context/UserContext'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <UserProvider>
      <ThemeProvider>
        <NotificationProvider>
          <ComplaintProvider>
            <FeedbackProvider>
              <BillingProvider>
                <VisitorProvider>
                  <AmenityProvider>
                    <App />
                  </AmenityProvider>
                </VisitorProvider>
              </BillingProvider>
            </FeedbackProvider>
          </ComplaintProvider>
        </NotificationProvider>
      </ThemeProvider>
    </UserProvider>
  </StrictMode>,
)
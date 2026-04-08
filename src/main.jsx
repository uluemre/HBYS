import React from 'react'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import SetPasswordPage from './pages/SetPasswordPage.jsx'


// React Router kurmadan basit URL yönlendirme
const pathname = window.location.pathname;

const Root = () => {
  if (pathname === '/set-password') {
    return <SetPasswordPage />;
  }
  return <App />;
};

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Root />
  </StrictMode>,
)
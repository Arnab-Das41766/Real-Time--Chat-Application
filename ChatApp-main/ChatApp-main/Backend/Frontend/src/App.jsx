import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { UserProvider } from './context/user.context'
import AboutApp from './screens/AboutApp'
import Login from './screens/Login'
import Register from './screens/Register'
import AuthGateway from './screens/AuthGateway';
import ChatHome from './screens/ChatHome';
import ChatBox from './screens/ChatBox';

const App = () => {
  return (
    <UserProvider>
      <Router>
        <Routes>
          <Route path="/" element={<AboutApp />} />
          <Route path="/auth" element={<AuthGateway />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/chathome" element={<ChatHome />} />
          <Route path="/chat/:chatId" element={<ChatBox />} />
        </Routes>
      </Router>
    </UserProvider>
  )
}

export default App
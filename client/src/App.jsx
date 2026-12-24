import { BrowserRouter, Routes, Route } from "react-router-dom"
import AuthForm from "./pages/AuthForm"
import Chat from "./pages/Chat"

const App = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<AuthForm key="login" />} />
      <Route path="/signup" element={<AuthForm key="signup" isSignup />} />
      <Route path="/chat" element={<Chat />} />
    </Routes>
  </BrowserRouter>
)

export default App

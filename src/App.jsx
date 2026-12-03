
import { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { supabase } from './lib/supabase'

import Navbar from './components/Navbar'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import CreateBlog from './pages/CreateBlog'
import BlogDetails from './pages/BlogDetails'
import MyBlogs from './pages/MyBlogs'
import EditBlog from './pages/EditBlog'

import './App.css'

function AppContent() {
  const [session, setSession] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
      setLoading(false)
    })

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setSession(session)
      }
    )

    return () => subscription.unsubscribe()
  }, [])

  if (loading) return <div className="loading-screen">Loading BlogSpace...</div>

  return (
    <>
      <Navbar session={session} />

      <Routes>
        <Route path="/" element={<Home session={session} />} />
        <Route path="/login" element={session ? <Navigate to="/" /> : <Login />} />
        <Route path="/register" element={session ? <Navigate to="/" /> : <Register />} />
        <Route path="/blog/:id" element={<BlogDetails session={session} />} />

        <Route
          path="/create"
          element={session ? <CreateBlog session={session} /> : <Navigate to="/login" />}
        />

        <Route
          path="/my-blogs"
          element={session ? <MyBlogs session={session} /> : <Navigate to="/login" />}
        />

        <Route
          path="/edit/:id"
          element={session ? <EditBlog session={session} /> : <Navigate to="/login" />}
        />

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  )
}

export default App


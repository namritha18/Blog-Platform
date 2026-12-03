import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'

function Navbar({ session }) {
  const navigate = useNavigate()

  const handleLogout = async () => {
    await supabase.auth.signOut()
    navigate('/login')
  }

  return (
    <nav className="navbar">
      <Link to="/" className="logo">BlogSpace.</Link>

      <div className="nav-links">
        <Link to="/">Home</Link>

        {session ? (
          <>
            <Link to="/my-blogs">My Blogs</Link>
            <Link to="/create">Write Blog</Link>
            <button onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register" className="nav-register">Get Started</Link>
          </>
        )}
      </div>
    </nav>
  )
}

export default Navbar
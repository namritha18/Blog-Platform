
import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'

function MyBlogs({ session }) {
  const [blogs, setBlogs] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedBlog, setSelectedBlog] = useState(null)
  const [deleting, setDeleting] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    fetchBlogs()
  }, [])

  const fetchBlogs = async () => {
    const { data, error } = await supabase
      .from('blog_posts')
      .select('*')
      .eq('user_id', session.user.id)
      .order('created_at', { ascending: false })

    if (!error) {
      setBlogs(data || [])
    } else {
      setErrorMessage(error.message)
    }

    setLoading(false)
  }

  const deleteBlog = async () => {
    if (!selectedBlog) return

    setDeleting(true)
    setErrorMessage('')

    const { error } = await supabase
      .from('blog_posts')
      .delete()
      .eq('id', selectedBlog.id)

    if (error) {
      setErrorMessage(error.message)
    } else {
      setBlogs(previous =>
        previous.filter(blog => blog.id !== selectedBlog.id)
      )
      setSelectedBlog(null)
    }

    setDeleting(false)
  }

  const editBlog = (blog) => {
    navigate(`/edit/${blog.id}`, { state: { blog } })
  }

  return (
    <div className="myblogs-page">
      <div className="myblogs-heading">
        <div>
          <h1>My Blogs</h1>
          <p>Manage all the stories you have published.</p>
        </div>

        <Link to="/create" className="hero-button">
          + Write Blog
        </Link>
      </div>

      {errorMessage && (
        <p className="blog-error">{errorMessage}</p>
      )}

      {loading ? (
        <p>Loading your blogs...</p>
      ) : blogs.length === 0 ? (
        <div className="empty-state">
          <h3>You haven't published any blogs yet.</h3>
          <p>Start sharing your ideas with the world!</p>
          <Link to="/create">Create your first blog →</Link>
        </div>
      ) : (
        <div className="blog-grid">
          {blogs.map(blog => (
            <article className="blog-card" key={blog.id}>
              <div className="blog-card-content">
                <span className="blog-label">YOUR ARTICLE</span>
                <h3>{blog.title}</h3>
                <p>{blog.content.slice(0, 120)}...</p>
                <small>
                  {new Date(blog.created_at).toLocaleDateString()}
                </small>

                <div className="blog-actions">
                  <Link to={`/blog/${blog.id}`}>View</Link>
                  <button onClick={() => editBlog(blog)}>Edit</button>
                  <button onClick={() => setSelectedBlog(blog)}>
                    Delete
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {selectedBlog && (
        <div className="delete-modal-overlay">
          <div className="delete-modal">
            <div className="delete-modal-icon">!</div>

            <h2>Delete this blog?</h2>

            <p>
              Are you sure you want to delete
              <strong> "{selectedBlog.title}"</strong>?
              This action cannot be undone.
            </p>

            <div className="delete-modal-actions">
              <button
                className="cancel-delete"
                onClick={() => setSelectedBlog(null)}
                disabled={deleting}
              >
                Cancel
              </button>

              <button
                className="confirm-delete"
                onClick={deleteBlog}
                disabled={deleting}
              >
                {deleting ? 'Deleting...' : 'Yes, Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default MyBlogs


import { useEffect, useState } from 'react'
import { useNavigate, useParams, Link, useLocation } from 'react-router-dom'
import { supabase } from '../lib/supabase'

function EditBlog({ session }) {
  const { id } = useParams()
  const navigate = useNavigate()
  const location = useLocation()

  const [title, setTitle] = useState(location.state?.blog?.title || '')
  const [content, setContent] = useState(location.state?.blog?.content || '')
  const [loading, setLoading] = useState(!location.state?.blog)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!location.state?.blog) fetchBlog()
  }, [id])

  const fetchBlog = async () => {
    const { data, error } = await supabase
      .from('blog_posts')
      .select('*')
      .eq('id', id)
      .eq('user_id', session.user.id)
      .single()

    if (error) {
      setError('Blog not found or you cannot edit this blog.')
    } else {
      setTitle(data.title)
      setContent(data.content)
    }

    setLoading(false)
  }

  const handleUpdate = async (e) => {
    e.preventDefault()
    setSaving(true)
    setError('')

    const { error } = await supabase
      .from('blog_posts')
      .update({ title, content })
      .eq('id', id)
      .eq('user_id', session.user.id)

    setSaving(false)

    if (error) {
      setError(error.message)
    } else {
      navigate('/my-blogs')
    }
  }

  if (loading) return <p>Loading blog...</p>

  return (
    <div className="create-page">
      <Link to="/my-blogs" className="back-link">← Back to My Blogs</Link>

      <form className="create-card" onSubmit={handleUpdate}>
        <h1>Edit Your Story</h1>
        <p>Make changes to your published blog.</p>

        {error && <p className="error">{error}</p>}

        <label>Blog Title</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <label>Your Story</label>
        <textarea
          rows={12}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
        />

        <button type="submit" disabled={saving}>
          {saving ? 'Saving...' : 'Save Changes'}
        </button>
      </form>
    </div>
  )
}

export default EditBlog

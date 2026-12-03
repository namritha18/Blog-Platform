
import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'

function CreateBlog({ session }) {
  const navigate = useNavigate()
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!session) {
      navigate('/login')
      return
    }

    setLoading(true)
    setError('')

    const { data, error } = await supabase
      .from('blog_posts')
      .insert({
        title,
        content,
        user_id: session.user.id
      })
      .select()
      .single()

    setLoading(false)

    if (error) {
      setError(error.message)
    } else {
      navigate(`/blog/${data.id}`)
    }
  }

  return (
    <div className="create-page">
      <Link to="/" className="back-link">← Back to Home</Link>

      <form className="create-card" onSubmit={handleSubmit}>
        <h1>Write Your Story</h1>
        <p>Share your ideas and inspire others.</p>

        {error && <p className="error">{error}</p>}

        <label>Blog Title</label>
        <input
          type="text"
          placeholder="Enter an interesting title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <label>Your Story</label>
        <textarea
          placeholder="Start writing your story here..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={12}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? 'Publishing...' : 'Publish Blog'}
        </button>
      </form>
    </div>
  )
}

export default CreateBlog

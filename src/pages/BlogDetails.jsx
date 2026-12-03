
import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'

function BlogDetails({ session }) {
  const { id } = useParams()
  const [blog, setBlog] = useState(null)
  const [comments, setComments] = useState([])
  const [newComment, setNewComment] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchBlog()
    fetchComments()
  }, [id])

  const fetchBlog = async () => {
    const { data, error } = await supabase
      .from('blog_posts')
      .select('*')
      .eq('id', id)
      .single()

    if (error) setError(error.message)
    else setBlog(data)

    setLoading(false)
  }

  const fetchComments = async () => {
    const { data, error } = await supabase
      .from('comments')
      .select('*')
      .eq('post_id', id)
      .order('created_at', { ascending: true })

    if (!error) setComments(data || [])
  }

  const addComment = async (e) => {
    e.preventDefault()

    if (!session || !newComment.trim()) return

    const { error } = await supabase.from('comments').insert({
      post_id: Number(id),
      user_id: session.user.id,
      comment: newComment.trim()
    })

    if (error) {
      alert(error.message)
    } else {
      setNewComment('')
      fetchComments()
    }
  }

  const deleteComment = async (commentId) => {
    const { error } = await supabase
      .from('comments')
      .delete()
      .eq('id', commentId)

    if (error) alert(error.message)
    else fetchComments()
  }

  if (loading) return <p>Loading blog...</p>
  if (!blog) return <p>{error || 'Blog not found.'}</p>

  return (
    <div className="details-page">
      <Link to="/" className="back-link">← Back to Home</Link>

      <article className="details-card">
        <span className="blog-label">ARTICLE</span>
        <h1>{blog.title}</h1>
        <small>
          Published on {new Date(blog.created_at).toLocaleDateString()}
        </small>
        <div className="blog-full-content">{blog.content}</div>
      </article>

      <section className="comments-section">
        <h2>Comments ({comments.length})</h2>

        {session ? (
          <form onSubmit={addComment} className="comment-form">
            <textarea
              placeholder="Share your thoughts..."
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              required
            />
            <button type="submit">Post Comment</button>
          </form>
        ) : (
          <p><Link to="/login">Login</Link> to add a comment.</p>
        )}

        {comments.map(comment => (
          <div className="comment-card" key={comment.id}>
            <p>{comment.comment}</p>
            <small>{new Date(comment.created_at).toLocaleString()}</small>

            {session?.user.id === comment.user_id && (
              <button onClick={() => deleteComment(comment.id)}>
                Delete
              </button>
            )}
          </div>
        ))}
      </section>
    </div>
  )
}

export default BlogDetails

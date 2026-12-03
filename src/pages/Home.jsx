
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'

function Home({ session }) {
  const [blogs, setBlogs] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')

  useEffect(() => {
    fetchBlogs()
  }, [])

  const fetchBlogs = async () => {
    const { data, error } = await supabase
      .from('blog_posts')
      .select('*')
      .order('created_at', { ascending: false })

    if (!error) setBlogs(data || [])
    setLoading(false)
  }

  const filteredBlogs = blogs.filter(blog =>
    blog.title.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="home-page">
      <section className="hero">
        <span className="hero-tag">WELCOME TO BLOGSPACE</span>
        <h1>Ideas Worth Sharing.<br /><span>Stories Worth Reading.</span></h1>
        <p>Discover inspiring stories, share your thoughts and connect with writers around the world.</p>

        {session && (
          <Link to="/create" className="hero-button">
            Start Writing →
          </Link>
        )}
      </section>

      <section className="blogs-section">
        <div className="section-heading">
          <div>
            <h2>Explore Stories</h2>
            <p>Discover the latest stories from our community.</p>
          </div>
          <input
            type="search"
            placeholder="Search blogs..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {loading ? (
          <p>Loading blogs...</p>
        ) : filteredBlogs.length === 0 ? (
          <div className="empty-state">
            <h3>No stories found</h3>
            <p>Be the first to share an interesting story!</p>
            {session && <Link to="/create">Write your first blog</Link>}
          </div>
        ) : (
          <div className="blog-grid">
            {filteredBlogs.map(blog => (
              <article className="blog-card" key={blog.id}>
                <div className="blog-card-content">
                  <span className="blog-label">ARTICLE</span>
                  <h3>{blog.title}</h3>
                  <p>{blog.content.slice(0, 130)}...</p>
                  <small>
                    {new Date(blog.created_at).toLocaleDateString()}
                  </small>
                  <Link to={`/blog/${blog.id}`}>Read More →</Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

export default Home

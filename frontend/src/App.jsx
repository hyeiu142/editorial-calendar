import React, { useState, useEffect } from 'react'
import { Calendar, List, Plus, X, Pencil, Trash2, Send, Clock, LayoutGrid } from 'lucide-react'
import dayjs from 'dayjs'

const PLATFORMS = ['Facebook', 'LinkedIn', 'Twitter/X', 'Instagram', 'YouTube', 'TikTok']
const STATUSES = ['scheduled', 'published', 'draft']

const platformClass = (p) => {
  const map = {
    'Facebook': 'platform-facebook',
    'LinkedIn': 'platform-linkedin',
    'Twitter/X': 'platform-twitter',
    'Instagram': 'platform-instagram',
    'YouTube': 'platform-youtube',
    'TikTok': 'platform-tiktok',
  }
  return map[p] || 'platform-default'
}

const statusClass = (s) => `status-${s}`

function PostForm({ onSave, onClose, initial }) {
  const [form, setForm] = useState(initial || {
    title: '', platform: 'Facebook', scheduled_date: '', content_draft: '', status: 'scheduled'
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.title.trim() || !form.scheduled_date) return
    onSave({ ...form })
  }

  return (
    <div className="modal-backdrop" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="glass-card animate-fade-in" style={{ width: '100%', maxWidth: 520, padding: 28 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
          <h2 style={{ fontSize: 20, fontWeight: 700, background: 'linear-gradient(90deg, #a78bfa, #67e8f9)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            {initial ? 'Edit Post' : 'New Post'}
          </h2>
          <button onClick={onClose} style={{ background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer', padding: 4 }}>
            <X size={20} />
          </button>
        </div>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div>
            <label>Post Title *</label>
            <input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })}
              placeholder="Enter post title…" required />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <div>
              <label>Platform *</label>
              <select value={form.platform} onChange={e => setForm({ ...form, platform: e.target.value })}>
                {PLATFORMS.map(p => <option key={p}>{p}</option>)}
              </select>
            </div>
            <div>
              <label>Status</label>
              <select value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}>
                {STATUSES.map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
          </div>
          <div>
            <label>Scheduled Date & Time *</label>
            <input type="datetime-local" value={form.scheduled_date}
              onChange={e => setForm({ ...form, scheduled_date: e.target.value })} required />
          </div>
          <div>
            <label>Content Draft</label>
            <textarea value={form.content_draft}
              onChange={e => setForm({ ...form, content_draft: e.target.value })}
              placeholder="Write your post content here…"
              rows={4} style={{ resize: 'vertical' }} />
          </div>
          <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 4 }}>
            <button type="button" className="btn-secondary" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn-primary"><Send size={14} />{initial ? 'Update Post' : 'Schedule Post'}</button>
          </div>
        </form>
      </div>
    </div>
  )
}

function ListView({ posts, onEdit, onDelete }) {
  if (posts.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '60px 0', color: '#64748b' }}>
        <Calendar size={48} style={{ margin: '0 auto 12px', opacity: 0.4 }} />
        <p style={{ fontSize: 16, fontWeight: 500 }}>No posts scheduled yet</p>
        <p style={{ fontSize: 13, marginTop: 4 }}>Click "New Post" to get started</p>
      </div>
    )
  }
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      {posts.map(post => (
        <div key={post.id} className="glass-card animate-fade-in"
          style={{ padding: '14px 18px', display: 'flex', alignItems: 'flex-start', gap: 14, transition: 'transform 0.15s' }}
          onMouseEnter={e => e.currentTarget.style.transform = 'translateX(4px)'}
          onMouseLeave={e => e.currentTarget.style.transform = 'translateX(0)'}>
          <div style={{ flexShrink: 0, width: 44, height: 44, borderRadius: 10, background: 'linear-gradient(135deg, #7c3aed22, #06b6d422)', border: '1px solid #7c3aed33', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
            <span style={{ fontSize: 11, fontWeight: 700, color: '#a78bfa' }}>{dayjs(post.scheduled_date).format('MMM').toUpperCase()}</span>
            <span style={{ fontSize: 16, fontWeight: 800, color: '#e2e8f0', lineHeight: 1 }}>{dayjs(post.scheduled_date).format('DD')}</span>
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4, flexWrap: 'wrap' }}>
              <span style={{ fontWeight: 600, fontSize: 15, color: '#f1f5f9', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{post.title}</span>
              <span className={`platform-badge ${platformClass(post.platform)}`}>{post.platform}</span>
              <span className={`platform-badge ${statusClass(post.status)}`}>{post.status}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#64748b', fontSize: 12 }}>
              <Clock size={11} />
              <span>{dayjs(post.scheduled_date).format('ddd, MMM D YYYY • h:mm A')}</span>
            </div>
            {post.content_draft && (
              <p style={{ marginTop: 6, fontSize: 13, color: '#94a3b8', lineHeight: 1.5, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                {post.content_draft}
              </p>
            )}
          </div>
          <div style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
            <button className="btn-edit" onClick={() => onEdit(post)}><Pencil size={13} />Edit</button>
            <button className="btn-danger" onClick={() => onDelete(post.id)}><Trash2 size={13} />Delete</button>
          </div>
        </div>
      ))}
    </div>
  )
}

function WeekGrid({ posts }) {
  const today = dayjs().startOf('week')
  const weeks = Array.from({ length: 4 }, (_, wi) =>
    Array.from({ length: 7 }, (_, di) => today.add(wi * 7 + di, 'day'))
  )

  const postsByDate = {}
  posts.forEach(p => {
    const key = dayjs(p.scheduled_date).format('YYYY-MM-DD')
    if (!postsByDate[key]) postsByDate[key] = []
    postsByDate[key].push(p)
  })

  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 4, marginBottom: 6 }}>
        {dayNames.map(d => (
          <div key={d} style={{ textAlign: 'center', fontSize: 11, fontWeight: 600, color: '#64748b', padding: '4px 0', letterSpacing: '0.05em', textTransform: 'uppercase' }}>{d}</div>
        ))}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        {weeks.map((week, wi) => (
          <div key={wi} style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 4 }}>
            {week.map(day => {
              const key = day.format('YYYY-MM-DD')
              const dayPosts = postsByDate[key] || []
              const isToday = day.isSame(dayjs(), 'day')
              return (
                <div key={key} style={{
                  minHeight: 90,
                  borderRadius: 10,
                  padding: '8px 6px',
                  background: isToday ? 'rgba(124,58,237,0.12)' : 'rgba(22,33,62,0.6)',
                  border: isToday ? '1px solid rgba(124,58,237,0.45)' : '1px solid rgba(255,255,255,0.05)',
                  position: 'relative',
                  transition: 'all 0.2s',
                }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: isToday ? '#a78bfa' : '#64748b', marginBottom: 5 }}>
                    {day.format('D')}
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                    {dayPosts.slice(0, 3).map(p => (
                      <div key={p.id} className={`platform-badge ${platformClass(p.platform)}`}
                        style={{ fontSize: 9, padding: '2px 5px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', display: 'block' }}
                        title={p.title}>
                        {p.title.length > 12 ? p.title.slice(0, 12) + '…' : p.title}
                      </div>
                    ))}
                    {dayPosts.length > 3 && (
                      <div style={{ fontSize: 9, color: '#64748b', paddingLeft: 4 }}>+{dayPosts.length - 3} more</div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        ))}
      </div>
    </div>
  )
}

export default function App() {
  const [posts, setPosts] = useState([])
  const [view, setView] = useState('list')
  const [showForm, setShowForm] = useState(false)
  const [editingPost, setEditingPost] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchPosts = async () => {
    try {
      const res = await fetch('/api/posts')
      if (!res.ok) throw new Error('Failed to fetch posts')
      const data = await res.json()
      setPosts(data)
      setError(null)
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchPosts() }, [])

  const handleSave = async (form) => {
    try {
      const isoDate = new Date(form.scheduled_date).toISOString()
      const payload = { ...form, scheduled_date: isoDate }
      let res
      if (editingPost) {
        res = await fetch(`/api/posts/${editingPost.id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
      } else {
        res = await fetch('/api/posts', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
      }
      if (!res.ok) throw new Error('Failed to save post')
      await fetchPosts()
      setShowForm(false)
      setEditingPost(null)
    } catch (e) {
      setError(e.message)
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this post?')) return
    try {
      await fetch(`/api/posts/${id}`, { method: 'DELETE' })
      await fetchPosts()
    } catch (e) {
      setError(e.message)
    }
  }

  const handleEdit = (post) => {
    const localDate = dayjs(post.scheduled_date).format('YYYY-MM-DDTHH:mm')
    setEditingPost({ ...post, scheduled_date: localDate })
    setShowForm(true)
  }

  const upcomingCount = posts.filter(p => dayjs(p.scheduled_date).isAfter(dayjs())).length
  const publishedCount = posts.filter(p => p.status === 'published').length

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #0f0f1a 0%, #1a1a2e 50%, #16213e 100%)' }}>
      {/* Header */}
      <header style={{ borderBottom: '1px solid rgba(255,255,255,0.06)', padding: '0 24px', height: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'rgba(15,15,26,0.85)', backdropFilter: 'blur(12px)', position: 'sticky', top: 0, zIndex: 40 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, background: 'linear-gradient(135deg, #7c3aed, #06b6d4)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Calendar size={20} color="white" />
          </div>
          <div>
            <h1 style={{ fontSize: 17, fontWeight: 800, background: 'linear-gradient(90deg, #a78bfa, #67e8f9)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', lineHeight: 1.2 }}>Editorial Calendar</h1>
            <p style={{ fontSize: 11, color: '#64748b', lineHeight: 1 }}>Social Media Planner</p>
          </div>
        </div>
        <button className="btn-primary" onClick={() => { setEditingPost(null); setShowForm(true) }}>
          <Plus size={16} />New Post
        </button>
      </header>

      <main style={{ maxWidth: 1100, margin: '0 auto', padding: '24px 16px' }}>
        {/* Stats Row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginBottom: 24 }}>
          {[
            { label: 'Total Posts', value: posts.length, color: '#a78bfa' },
            { label: 'Upcoming', value: upcomingCount, color: '#67e8f9' },
            { label: 'Published', value: publishedCount, color: '#6ee7b7' },
          ].map(stat => (
            <div key={stat.label} className="glass-card" style={{ padding: '16px 20px', display: 'flex', alignItems: 'center', gap: 14 }}>
              <div style={{ fontSize: 32, fontWeight: 800, color: stat.color, lineHeight: 1 }}>{stat.value}</div>
              <div style={{ fontSize: 13, color: '#94a3b8', fontWeight: 500 }}>{stat.label}</div>
            </div>
          ))}
        </div>

        {/* View Toggle + Content */}
        <div className="glass-card" style={{ padding: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
            <h2 style={{ fontSize: 16, fontWeight: 700, color: '#f1f5f9' }}>
              {view === 'list' ? 'Scheduled Posts' : 'Week Overview'}
            </h2>
            <div style={{ display: 'flex', gap: 4, background: 'rgba(0,0,0,0.3)', borderRadius: 10, padding: 4 }}>
              {[
                { id: 'list', icon: <List size={15} />, label: 'List' },
                { id: 'grid', icon: <LayoutGrid size={15} />, label: 'Calendar' },
              ].map(v => (
                <button key={v.id} onClick={() => setView(v.id)}
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: 5,
                    padding: '6px 14px', borderRadius: 7, border: 'none',
                    background: view === v.id ? 'linear-gradient(135deg, #7c3aed, #06b6d4)' : 'transparent',
                    color: view === v.id ? 'white' : '#64748b',
                    fontSize: 13, fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s'
                  }}>
                  {v.icon}{v.label}
                </button>
              ))}
            </div>
          </div>

          {error && (
            <div style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: 10, padding: '10px 14px', marginBottom: 16, color: '#f87171', fontSize: 13 }}>
              ⚠ {error}
            </div>
          )}

          {loading ? (
            <div style={{ textAlign: 'center', padding: '40px 0', color: '#64748b' }}>
              <div style={{ width: 32, height: 32, border: '3px solid #7c3aed', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 0.8s linear infinite', margin: '0 auto 12px' }} />
              Loading posts…
              <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
            </div>
          ) : view === 'list' ? (
            <ListView posts={posts} onEdit={handleEdit} onDelete={handleDelete} />
          ) : (
            <WeekGrid posts={posts} />
          )}
        </div>
      </main>

      {showForm && (
        <PostForm
          initial={editingPost}
          onSave={handleSave}
          onClose={() => { setShowForm(false); setEditingPost(null) }}
        />
      )}
    </div>
  )
}

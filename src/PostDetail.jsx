import React, { useState, useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import './PostDetail.css'
import { API_BASE_URL } from './constants' // htmlとして処理

export const PostDetail = () => {
  const { id } = useParams()
  const [post, setPost] = useState(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const fetcher = async () => {
      setLoading(true)
      const res = await fetch(`${API_BASE_URL}/posts/${id}`)
      const { post } = await res.json()
      setPost(post)
      setLoading(false)
    }
    fetcher()
  }, [id])

  if (loading) return <div>読み込み中...</div>
  if (!loading && !post) return <div>記事が見つかりません</div>

  return (
    <div className="post-detail-container">
      <div className="post">
        <div className="post-image">
          <img src={post.thumbnailUrl} alt="" />
        </div>
        <div className="post-content">
          <div className="post-meta">
            <div className="post-date">
              {new Date(post.createdAt).toLocaleDateString()}
            </div>
            <div className="post-categories">
              {post.categories.map((category) => (
                <div key={category} className="category-tag">
                  {category}
                </div>
              ))}
            </div>
          </div>
          <div className="post-detail-title">{post.title}</div>         
          
          {/* htmlとして処理 */}
          <div
            className="post-body"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          <div className="mt40"><Link to ="/" className="link-top">記事一覧へ戻る</Link></div>
        </div>
        
      </div>
    </div>
  )
}
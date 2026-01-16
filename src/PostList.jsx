// PostList.jsx
import { posts } from "./data/posts";
import { Link } from "react-router-dom";
import "./PostList.css";

export default function PostList() {
  return (
    <div className="post-list-container">
      <ul style={{ padding: 0 }}>
        {posts.map((post) => (
          <li key={post.id} className="post-item">
            <Link to={`/posts/${post.id}`} className="post-link">
              <div className="post-header">
                <span className="post-date">
                  {new Date(post.createdAt).toLocaleDateString()}
                </span>
                <div className="post-categories">
                  {post.categories.map((category) => (
                    <p key={category} className="category-tag">
                      {category}
                    </p>
                  ))}
                </div>
              </div>
              <h2 className="post-title">{post.title}</h2>
              <div
                className="post-summary"
                dangerouslySetInnerHTML={{ __html: post.content }}
              />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
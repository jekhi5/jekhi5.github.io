import { Link } from 'react-router-dom';
import { Blog } from 'types';
import './index.css';

export default function BlogCardComponent({ blog }: { blog: Blog }) {
    return (
        <Link key={blog.id} to={`/blog/${blog.id}`} className="blog-card">
            <div className="blog-card-header">
                <h3>{blog.name}</h3>
            </div>

            <p className="blog-card-summary">{blog.summary}</p>

            <div className="blog-card-tags">
                {blog.tags ? (
                    blog.tags.sort().map((tag) => (
                        <span key={tag} className="blog-card-tag">
                            {tag}
                        </span>
                    ))
                ) : (
                    <></>
                )}
            </div>
        </Link>
    );
}

import { useParams, Navigate, Link } from 'react-router-dom';
import { allBlogs } from '../../../data/BlogPosts/index';
import MarkdownBlogPost from '../PostComponent';
import { formatBlogDate } from 'utils/dateFormatters';
import RetractableText from '../RetractableText';
import { BACKWARD_ARROW } from 'utils/unicodeMarks';
import { BlogPost } from 'types';

export default function BlogPostRouter() {
    const { blogId } = useParams<{ blogId: string }>();
    const { year } = useParams<{ year: string }>();
    const { postId } = useParams<{ postId: string }>();

    const blog = allBlogs.find((b) => b.id === blogId);

    if (
        !blog ||
        (blog.kind === 'annual' && year === undefined) ||
        (blog.kind === 'static' && year !== undefined) ||
        (blog.kind === 'annual' && isNaN(Number(year)))
    ) {
        return <Navigate to="/blog/unknown" replace />;
    }

    const post =
        year !== undefined
            ? (blog.posts[Number(year)] as BlogPost[]).find(
                  (p) => p.id === postId,
              )
            : (blog.posts as BlogPost[]).find((p) => p.id === postId);

    if (!post) {
        return <Navigate to={`/blog/${blogId}/unknown`} replace />;
    }

    return (
        <>
            <div
                style={{
                    maxWidth: '800px',
                    margin: '0 auto',
                    padding: '2rem 1rem 0',
                }}
            >
                <Link
                    to={`/blog/${blogId}`}
                    style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        color: '#3b82f6',
                        textDecoration: 'none',
                        fontWeight: '500',
                        transition: 'color 0.2s ease',
                    }}
                    onMouseEnter={(e) =>
                        (e.currentTarget.style.color = '#2563eb')
                    }
                    onMouseLeave={(e) =>
                        (e.currentTarget.style.color = '#3b82f6')
                    }
                >
                    {`${BACKWARD_ARROW} Back to ${blog.name} blog`}
                </Link>
            </div>
            {post.prePostDialogueBoxes &&
                post.prePostDialogueBoxes.map((dialogueBox) => (
                    <div
                        style={{
                            maxWidth: '800px',
                            margin: '0 auto',
                            padding: '0 1rem',
                        }}
                    >
                        <RetractableText
                            title={dialogueBox.title ?? ''}
                            type={dialogueBox.type}
                            markdown={dialogueBox.markdown}
                            startOpen={dialogueBox.startOpen ?? true}
                        />
                    </div>
                ))}
            <MarkdownBlogPost
                title={post.title}
                date={formatBlogDate(post.date)}
                tags={post.tags}
                markdown={post.markdown}
            />
        </>
    );
}

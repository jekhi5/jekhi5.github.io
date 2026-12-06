import { useParams, Navigate, Link, useLocation } from 'react-router-dom';
import { allBlogs } from '../../../data/BlogPosts/index';
import RetractableText from '../RetractableText';
import { BACKWARD_ARROW } from 'utils/unicodeMarks';
import PostCardComponent from '../PostCardComponent';
import { BlogPost, retractableHeaderType } from 'types';
import { whatIsAdventOfCodeBox } from 'data/BlogPosts/AdventOfCode';
import './index.css';

export default function BlogRouter() {
    const { blogId } = useParams<{ blogId: string }>();
    const showUnknown = useLocation().pathname.endsWith('unknown');

    const blog = allBlogs.find((b) => b.id === blogId);

    if (!blog) {
        return <Navigate to="/blog/unknown" replace />;
    }

    const blogExplanation = `
I'm writing these posts explaining my solutions to [Advent of Code](https://www.adventofcode.com) puzzles to practice articulating myself technically. If you're interested, try solving the puzzle for the corresponding day yourself first, then compare your approach with my solution to see if we thought about it similarly. You can also find all my solutions for each year I've participated at [this repository](https://www.github.com/jekhi5/advent-of-code).

Also, my solutions are not necessarily optimal. I use these puzzles as a way to stretch my algorithms knowledge and, more importantly, to have fun while coding -- separate from my daily life as a programmer. If you see ways I might improve any of my solutions, please feel free to email me through [the contact form](/#/contact) on this portfolio.

Finally, if you're interested in another perspective, consider checking out my friend [Emery's blog](https://www.jacobowitz.org/blog.html) to explore his solutions and learn about his thought process.
            `.trim();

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
                    to="/blog"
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
                    {`${BACKWARD_ARROW} Back to All Blogs`}
                </Link>
            </div>

            <div className="post-list">
                <h2 className="header">{blog.name}</h2>
                {showUnknown ? (
                    <RetractableText
                        markdown="Could not find a blog at that location!"
                        type={retractableHeaderType.DANGER}
                        title={'Unknown Page!'}
                        startOpen={true}
                    ></RetractableText>
                ) : (
                    <></>
                )}
                {blog.id === 'aoc' ? (
                    <>
                        <RetractableText
                            title={'What is this blog?'}
                            type={retractableHeaderType.NORMAL}
                            markdown={blogExplanation}
                            startOpen={!showUnknown}
                        />
                        <RetractableText
                            title={whatIsAdventOfCodeBox.title}
                            type={whatIsAdventOfCodeBox.type}
                            markdown={whatIsAdventOfCodeBox.markdown}
                            startOpen={whatIsAdventOfCodeBox.startOpen}
                        />{' '}
                    </>
                ) : (
                    <></>
                )}
                {blog.kind === 'static'
                    ? (blog.posts as BlogPost[]).map((post) => (
                          <PostCardComponent blogId={blog.id} post={post} />
                      ))
                    : Object.entries(
                          blog.posts as Record<number, BlogPost[]>,
                      ).map(([year, posts]) => (
                          <>
                              <h2>{year}</h2>
                              {posts.map((post) => (
                                  <PostCardComponent
                                      blogId={blog.id}
                                      post={post}
                                      year={Number(year)}
                                  />
                              ))}
                          </>
                      ))}
            </div>
        </>
    );
}

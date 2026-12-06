import './index.css';

import { allBlogs } from '../../data/BlogPosts';
import BlogCardComponent from './BlogCardComponent';
import RetractableText from './RetractableText';
import { retractableHeaderType } from 'types';
import { useLocation } from 'react-router-dom';

export default function BlogList() {
    const showUnknown = useLocation().pathname.endsWith('unknown');
    return (
        <>
            <div className="blog-list">
                <h2 className="header">Blog</h2>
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
                {allBlogs.map((blog) => (
                    <BlogCardComponent blog={blog} />
                ))}
            </div>
        </>
    );
}

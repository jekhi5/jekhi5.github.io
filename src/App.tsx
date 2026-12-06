import Projects from './components/Projects';
import './App.css';
import { Route, Routes } from 'react-router-dom';
import Home from 'components/Home';
import Header from 'components/Header';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import WorkHistory from 'components/WorkHistory';
import ContactForm from 'components/ContactForm';
import BlogList from 'components/Blog/index';
import BlogPostRouter from 'components/Blog/BlogPostRouter';
import ScrollToTop from 'components/ScrollToTop';
import { ReduceMotionProvider } from 'context/SmoothScrollContext';
import BlogRouter from 'components/Blog/BlogRouter';

function App() {
    return (
        <ReduceMotionProvider>
            <div className="App">
                <ScrollToTop />
                <Header />
                <Routes>
                    <Route path="" element={<Home />} />
                    <Route path="/projects" element={<Projects />} />
                    <Route path="/work" element={<WorkHistory />} />
                    <Route path="/contact" element={<ContactForm />} />
                    <Route path="/blog" element={<BlogList />} />
                    <Route path="/blog/unknown" element={<BlogList />} />
                    <Route path="/blog/:blogId" element={<BlogRouter />} />
                    <Route
                        path="/blog/:blogId/unknown"
                        element={<BlogRouter />}
                    />
                    <Route
                        path="/blog/:blogId/:year?/:postId"
                        element={<BlogPostRouter />}
                    />
                    <Route path="*" element={<Home />} />
                </Routes>
            </div>
        </ReduceMotionProvider>
    );
}

export default App;

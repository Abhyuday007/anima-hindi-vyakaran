import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Home from './pages/Home';
import CourseSelection from './pages/CourseSelection';
import ClassSelection from './pages/ClassSelection';
import TopicList from './pages/TopicList';
import ContentPage from './pages/ContentPage';

function AnimatedRoutes() {
    const location = useLocation();

    return (
        <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
                <Route path="/" element={<Home />} />
                <Route path="/board/:boardId" element={<CourseSelection />} />
                <Route path="/board/:boardId/course/:courseId" element={<ClassSelection />} />
                <Route path="/board/:boardId/course/:courseId/class/:classId" element={<TopicList />} />
                <Route path="/board/:boardId/course/:courseId/class/:classId/topic/:topicId" element={<ContentPage />} />
            </Routes>
        </AnimatePresence>
    );
}

function App() {
    return (
        <BrowserRouter>
            <div className="app-container">
                <AnimatedRoutes />
            </div>
        </BrowserRouter>
    );
}

export default App;

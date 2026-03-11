import React from 'react';
import Header from '../components/Header';
import Card from '../components/Card';
import BackButton from '../components/BackButton';
import { grammarData } from '../data/mockData';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function CourseSelection() {
    const { boardId } = useParams();
    const navigate = useNavigate();

    const board = grammarData.boards.find(b => b.id === boardId);

    if (!board) return <div style={{ padding: '20px' }}>Board not found</div>;

    return (
        <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ type: "spring", stiffness: 200, damping: 25 }}
        >
            <Header />
            <main style={{ padding: '32px 20px' }}>
                <BackButton to="/" />
                <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                    <motion.h2
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        style={{ marginBottom: '8px', color: 'var(--color-maroon)', fontSize: '2.5rem' }}
                    >
                        {board.name}
                    </motion.h2>
                    <p style={{ color: 'var(--color-saffron)', fontFamily: 'var(--font-serif)', fontSize: '1.4rem', fontStyle: 'italic' }}>
                        Select Your Course
                    </p>
                </div>

                <div style={{ display: 'grid', gap: '24px' }}>
                    {board.courses.map((course, index) => (
                        <Card
                            key={course.id}
                            title={course.name}
                            description={course.description}
                            unavailable={!course.available}
                            index={index}
                            onClick={() => navigate(`/board/${board.id}/course/${course.id}`)}
                        />
                    ))}
                </div>
            </main>
        </motion.div>
    );
}

import React from 'react';
import Header from '../components/Header';
import Card from '../components/Card';
import BackButton from '../components/BackButton';
import { grammarData } from '../data/mockData';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function ClassSelection() {
    const { boardId, courseId } = useParams();
    const navigate = useNavigate();

    const board = grammarData.boards.find(b => b.id === boardId);
    const course = board?.courses.find(c => c.id === courseId);

    if (!course) return <div style={{ padding: '20px' }}>Course not found</div>;

    return (
        <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ type: "spring", stiffness: 200, damping: 25 }}
        >
            <Header />
            <main style={{ padding: '32px 20px' }}>
                <BackButton />
                <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                    <motion.h2
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        style={{ marginBottom: '8px', color: 'var(--color-maroon)', fontSize: '2.5rem' }}
                    >
                        {course.name}
                    </motion.h2>
                    <p style={{ color: 'var(--color-emerald)', fontFamily: 'var(--font-serif)', fontSize: '1.4rem', fontStyle: 'italic' }}>
                        Choose Your Class
                    </p>
                </div>

                <div style={{ display: 'grid', gap: '24px' }}>
                    {course.classes.map((cls, index) => (
                        <Card
                            key={cls.id}
                            title={cls.name}
                            index={index}
                            onClick={() => navigate(`/board/${boardId}/course/${courseId}/class/${cls.id}`)}
                            style={{ textAlign: 'center', padding: '40px 24px' }}
                        />
                    ))}
                </div>
            </main>
        </motion.div>
    );
}

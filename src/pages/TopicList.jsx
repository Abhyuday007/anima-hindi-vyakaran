import React from 'react';
import Header from '../components/Header';
import Card from '../components/Card';
import BackButton from '../components/BackButton';
import { grammarData } from '../data/mockData';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function TopicList() {
    const { boardId, courseId, classId } = useParams();
    const navigate = useNavigate();

    const board = grammarData.boards.find(b => b.id === boardId);
    const course = board?.courses.find(c => c.id === courseId);
    const cls = course?.classes?.find(c => c.id === classId);

    if (!cls) return <div style={{ padding: '20px' }}>Class not found</div>;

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
                        {cls.name} Vyakaran
                    </motion.h2>
                    <p style={{ color: 'var(--color-gold)', fontFamily: 'var(--font-serif)', fontSize: '1.4rem', fontStyle: 'italic', fontWeight: '600' }}>
                        Explore Topics
                    </p>
                </div>

                <div style={{ display: 'grid', gap: '24px' }}>
                    {cls.topics.map((topic, index) => (
                        <Card
                            key={topic.id}
                            title={topic.title}
                            description={topic.description}
                            index={index}
                            onClick={() => navigate(`/board/${boardId}/course/${courseId}/class/${classId}/topic/${topic.id}`)}
                            style={{ padding: '24px' }}
                        />
                    ))}
                </div>
            </main>
        </motion.div>
    );
}

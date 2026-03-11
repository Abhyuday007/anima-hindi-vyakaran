import React from 'react';
import Header from '../components/Header';
import BackButton from '../components/BackButton';
import { grammarData } from '../data/mockData';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function ContentPage() {
    const { boardId, courseId, classId, topicId } = useParams();

    const board = grammarData.boards.find(b => b.id === boardId);
    const course = board?.courses.find(c => c.id === courseId);
    const cls = course?.classes?.find(c => c.id === classId);
    const topic = cls?.topics?.find(t => t.id === topicId);

    if (!topic) return <div style={{ padding: '20px' }}>Topic not found</div>;

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1, delayChildren: 0.2 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 200, damping: 20 } }
    };

    return (
        <motion.div
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0 }}
            variants={containerVariants}
        >
            <Header />
            <main style={{ padding: '32px 20px', paddingBottom: '80px' }}>
                <BackButton />

                <motion.div
                    className="ornate-border"
                    variants={itemVariants}
                    style={{
                        padding: '32px 24px',
                        marginTop: '16px',
                        backgroundColor: 'var(--bg-cream)',
                        boxShadow: '0 10px 40px rgba(90, 14, 24, 0.1)',
                        borderRadius: '4px'
                    }}
                >
                    <h2 style={{
                        color: 'var(--color-maroon)',
                        marginBottom: '32px',
                        fontSize: '2.2rem',
                        textAlign: 'center',
                        borderBottom: '2px dotted var(--color-gold)',
                        paddingBottom: '16px'
                    }}>
                        {topic.title}
                    </h2>

                    <motion.div variants={itemVariants} style={{ marginBottom: '40px' }}>
                        <h3 style={{ fontSize: '1.4rem', color: 'var(--color-emerald)', marginBottom: '12px' }}>
                            ✦ नियम (Rules)
                        </h3>
                        <p style={{ whiteSpace: 'pre-line', color: 'var(--text-dark)', lineHeight: '1.8', fontSize: '1.1rem' }}>
                            {topic.content.rules}
                        </p>
                    </motion.div>

                    <motion.div variants={itemVariants} style={{ marginBottom: '40px' }}>
                        <h3 style={{ fontSize: '1.4rem', color: 'var(--color-emerald)', marginBottom: '16px' }}>
                            ✦ उदाहरण (Examples)
                        </h3>
                        <div style={{
                            background: '#F9F6F0',
                            borderRadius: '8px',
                            padding: '24px',
                            borderLeft: '4px solid var(--color-saffron)',
                            boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.02)'
                        }}>
                            {topic.content.examples.map((ex, i) => (
                                <div key={i} style={{
                                    marginBottom: i !== topic.content.examples.length - 1 ? '16px' : 0,
                                    fontSize: '1.1rem'
                                }}>
                                    <strong style={{ color: 'var(--color-maroon)' }}>{ex.rule}: </strong>
                                    <span style={{ color: 'var(--text-dark)' }}>{ex.example}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div variants={itemVariants}>
                        <h3 style={{ fontSize: '1.4rem', color: 'var(--color-emerald)', marginBottom: '16px' }}>
                            ✦ अभ्यास (Practice)
                        </h3>
                        <ul style={{
                            paddingLeft: '24px',
                            color: 'var(--text-dark)',
                            lineHeight: '1.8',
                            fontSize: '1.1rem',
                            listStyleType: 'square'
                        }}>
                            {topic.content.exercises.map((exercise, i) => (
                                <li key={i} style={{ marginBottom: '12px', color: 'var(--color-saffron)' }}>
                                    <span style={{ color: 'var(--text-dark)' }}>{exercise}</span>
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                </motion.div>
            </main>
        </motion.div>
    );
}

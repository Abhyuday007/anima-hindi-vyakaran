import React from 'react';
import Header from '../components/Header';
import Card from '../components/Card';
import { grammarData } from '../data/mockData';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function Home() {
    const navigate = useNavigate();

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
        >
            <Header />
            <main style={{ padding: '32px 20px' }}>
                <motion.h2
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    style={{ marginBottom: '32px', color: 'var(--color-maroon)', textAlign: 'center', fontSize: '2rem' }}
                >
                    Select Your Board
                </motion.h2>

                <div style={{ display: 'grid', gap: '24px' }}>
                    {grammarData.boards.map((board, index) => (
                        <Card
                            key={board.id}
                            title={board.name}
                            description={board.description}
                            index={index}
                            onClick={() => navigate(`/board/${board.id}`)}
                        />
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8, duration: 0.8 }}
                    style={{ marginTop: '48px', paddingTop: '32px', borderTop: '2px solid var(--border-ornate)' }}
                >
                    <h3 style={{ marginBottom: '24px', color: 'var(--color-emerald)', textAlign: 'center', fontFamily: 'var(--font-serif)', fontSize: '1.6rem' }}>
                        Explore Other Boards
                    </h3>
                    <div style={{ display: 'grid', gap: '20px' }}>
                        {grammarData.otherBoards.map((board, index) => (
                            <Card
                                key={board.id}
                                title={board.name}
                                unavailable={!board.available}
                                index={index}
                                style={{ padding: '20px', marginBottom: 0 }}
                            />
                        ))}
                    </div>
                </motion.div>
            </main>
        </motion.div>
    );
}

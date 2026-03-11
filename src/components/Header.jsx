import React from 'react';
import { motion } from 'framer-motion';

export default function Header() {
    return (
        <motion.header
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            style={{
                padding: '32px 20px',
                background: 'var(--color-maroon)',
                color: 'var(--text-light)',
                borderBottom: '6px solid var(--color-gold)',
                position: 'relative',
                zIndex: 10,
                textAlign: 'center',
                boxShadow: '0 8px 32px rgba(90, 14, 24, 0.4)'
            }}>
            {/* Decorative inner border */}
            <div style={{
                position: 'absolute',
                top: '8px', left: '8px', right: '8px', bottom: '8px',
                border: '1px dashed rgba(220, 168, 70, 0.4)',
                pointerEvents: 'none'
            }} />

            <h1 style={{
                fontSize: '2.5rem',
                color: 'var(--color-gold)',
                margin: 0,
                textShadow: '2px 2px 4px rgba(0,0,0,0.5)',
                letterSpacing: '0.02em'
            }}>
                अणिमा
            </h1>
            <h2 style={{
                fontSize: '1.2rem',
                color: 'var(--bg-cream)',
                fontFamily: 'var(--font-sans)',
                fontWeight: 400,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                marginTop: '8px',
                opacity: 0.9
            }}>
                Hindi Vyakaran
            </h2>
        </motion.header>
    );
}

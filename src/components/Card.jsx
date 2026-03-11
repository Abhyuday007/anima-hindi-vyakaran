import React from 'react';
import { motion } from 'framer-motion';

export default function Card({ title, description, unavailable, onClick, style, index = 0 }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
                type: "spring",
                stiffness: 260,
                damping: 20,
                delay: index * 0.1
            }}
            whileHover={!unavailable ? { scale: 1.02, y: -4 } : {}}
            whileTap={!unavailable ? { scale: 0.98 } : {}}
            className={`ornate-border ${unavailable ? 'unavailable' : ''}`}
            onClick={unavailable ? undefined : onClick}
            style={{
                padding: '32px 24px',
                marginBottom: '24px',
                cursor: unavailable ? 'not-allowed' : 'pointer',
                opacity: unavailable ? 0.6 : 1,
                backgroundColor: 'var(--bg-cream)',
                boxShadow: '0 10px 30px rgba(90, 14, 24, 0.08)',
                borderRadius: '8px', /* Slightly arched feel */
                borderTopLeftRadius: '24px',
                borderBottomRightRadius: '24px',
                position: 'relative',
                overflow: 'hidden',
                ...style
            }}
        >
            {/* Decorative corner accents */}
            <div style={{ position: 'absolute', top: 0, left: 0, width: '30px', height: '30px', borderTop: '3px solid var(--color-maroon)', borderLeft: '3px solid var(--color-maroon)', borderTopLeftRadius: '24px' }} />
            <div style={{ position: 'absolute', bottom: 0, right: 0, width: '30px', height: '30px', borderBottom: '3px solid var(--color-maroon)', borderRight: '3px solid var(--color-maroon)', borderBottomRightRadius: '24px' }} />

            <h3 style={{
                color: 'var(--color-maroon)',
                marginBottom: '12px',
                fontSize: '1.5rem',
                textAlign: 'center',
                position: 'relative',
                zIndex: 1
            }}>
                {title}
            </h3>

            {description && (
                <p style={{
                    fontSize: '1rem',
                    color: 'var(--text-muted)',
                    textAlign: 'center',
                    position: 'relative',
                    zIndex: 1
                }}>
                    {description}
                </p>
            )}

            {unavailable && (
                <div style={{ textAlign: 'center', marginTop: '16px' }}>
                    <span style={{
                        display: 'inline-block',
                        fontSize: '0.85rem',
                        color: 'var(--color-maroon)',
                        background: 'rgba(220, 168, 70, 0.2)',
                        padding: '6px 12px',
                        borderRadius: '4px',
                        border: '1px solid var(--color-gold)',
                        fontFamily: 'var(--font-sans)',
                        fontWeight: 500,
                        letterSpacing: '0.05em',
                        textTransform: 'uppercase'
                    }}>
                        Coming Soon
                    </span>
                </div>
            )}
        </motion.div>
    );
}

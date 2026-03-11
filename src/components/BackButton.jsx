import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function BackButton({ to }) {
    const navigate = useNavigate();

    return (
        <motion.button
            whileHover={{ x: -4 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => (to ? navigate(to) : navigate(-1))}
            style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                background: 'transparent',
                border: 'none',
                color: 'var(--color-maroon)',
                fontSize: '1.1rem',
                padding: '12px 0',
                marginBottom: '24px',
                fontFamily: 'var(--font-serif)',
                fontWeight: '600',
                textTransform: 'uppercase',
                letterSpacing: '0.05em'
            }}
        >
            <ArrowLeft size={24} color="var(--color-saffron)" />
            <span>Back</span>
        </motion.button>
    );
}

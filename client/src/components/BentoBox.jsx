import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

export const BentoBox = ({ children, className = '', delay = 0, title }) => {
    const ref = useRef(null);
    const [hover, setHover] = useState(false);

    // Mouse position for tilt effect
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    // Smooth spring physics for rotation
    const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [15, -15]), { stiffness: 150, damping: 20 });
    const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-15, 15]), { stiffness: 150, damping: 20 });

    const handleMouseMove = (e) => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();

        // Calculate mouse position relative to center of element (-0.5 to 0.5)
        const mouseX = (e.clientX - rect.left) / rect.width - 0.5;
        const mouseY = (e.clientY - rect.top) / rect.height - 0.5;

        x.set(mouseX);
        y.set(mouseY);
    };

    const handleMouseLeave = () => {
        setHover(false);
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            ref={ref}
            className={`bento-box ${className}`}
            initial={{ opacity: 0, scale: 0.9, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay, duration: 0.8, type: "spring", bounce: 0.4 }}
            style={{
                perspective: 1000,
                rotateX,
                rotateY,
                transformStyle: "preserve-3d"
            }}
            onMouseMove={(e) => {
                setHover(true);
                handleMouseMove(e);
            }}
            onMouseLeave={handleMouseLeave}
        >
            {/* Glass noise overlay */}
            <div className="noise-overlay"></div>

            {/* Content Container - Pushed forward in Z-space */}
            <div
                className="relative z-20 h-full flex flex-col"
                style={{ transform: "translateZ(30px)" }}
            >
                {title && (
                    <div className="flex items-center justify-between mb-3 border-b border-white/5 pb-2">
                        <h3 className="text-neon-blue text-xs uppercase tracking-[0.2em] font-bold flex items-center gap-2 glow-text">
                            {title}
                        </h3>
                        <div className="flex gap-1">
                            <div className="w-1 h-1 bg-neon-purple rounded-full animate-pulse"></div>
                            <div className="w-1 h-1 bg-neon-blue rounded-full animate-pulse delay-75"></div>
                            <div className="w-1 h-1 bg-neon-green rounded-full animate-pulse delay-150"></div>
                        </div>
                    </div>
                )}
                {children}
            </div>

            {/* Dynamic Glare Effect */}
            <motion.div
                className="absolute inset-0 z-30 pointer-events-none"
                style={{
                    background: useTransform(
                        [x, y],
                        ([latestX, latestY]) => `radial-gradient(circle at ${50 + latestX * 100}% ${50 + latestY * 100}%, rgba(255,255,255,0.1) 0%, transparent 60%)`
                    ),
                    opacity: hover ? 1 : 0,
                    transition: 'opacity 0.2s'
                }}
            />
        </motion.div>
    );
};

export default BentoBox;

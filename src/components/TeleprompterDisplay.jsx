import React, { useEffect, useRef, useState } from 'react';

export function TeleprompterDisplay({
    text,
    isPlaying,
    speed,
    fontSize,
    margin,
    onTogglePlay
}) {
    const containerRef = useRef(null);
    const contentRef = useRef(null);
    const requestRef = useRef();
    const lastTimeRef = useRef();
    const [scrollPos, setScrollPos] = useState(0);

    // Handle scrolling loop
    const animate = (time) => {
        if (lastTimeRef.current != undefined) {
            const deltaTime = time - lastTimeRef.current;
            // Speed factor: pixels per second. 
            // Speed 1 = 10px/s, Speed 100 = 500px/s approx
            const pixelsPerSecond = speed * 5;
            const moveAmount = (pixelsPerSecond * deltaTime) / 1000;

            setScrollPos(prev => {
                const newPos = prev + moveAmount;
                // Check if we reached the end
                if (containerRef.current) {
                    const maxScroll = containerRef.current.scrollHeight - containerRef.current.clientHeight;
                    if (newPos >= maxScroll + containerRef.current.clientHeight) { // Allow scrolling past end a bit
                        return prev; // Stop at end or loop? User didn't specify loop. Let's stop.
                    }
                }
                return newPos;
            });
        }
        lastTimeRef.current = time;
        requestRef.current = requestAnimationFrame(animate);
    };

    useEffect(() => {
        if (isPlaying) {
            requestRef.current = requestAnimationFrame(animate);
        } else {
            cancelAnimationFrame(requestRef.current);
            lastTimeRef.current = undefined;
        }
        return () => cancelAnimationFrame(requestRef.current);
    }, [isPlaying, speed]);

    // Sync scroll position to DOM
    useEffect(() => {
        if (containerRef.current) {
            containerRef.current.scrollTop = scrollPos;
        }
    }, [scrollPos]);

    // Handle manual scroll when paused
    const handleScroll = () => {
        if (!isPlaying && containerRef.current) {
            setScrollPos(containerRef.current.scrollTop);
        }
    };

    // Keyboard controls
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.code === 'Space') {
                e.preventDefault();
                onTogglePlay();
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [onTogglePlay]);

    return (
        <div
            className="teleprompter-container"
            ref={containerRef}
            onScroll={handleScroll}
            style={{
                paddingLeft: `${margin}%`,
                paddingRight: `${margin}%`,
            }}
        >
            <div
                className="teleprompter-content"
                ref={contentRef}
                style={{
                    fontSize: `${fontSize}px`,
                    paddingTop: '40vh', // Start text in middle/lower part
                    paddingBottom: '80vh', // Allow scrolling past end
                }}
            >
                {text.split('\n').map((line, i) => (
                    <p key={i}>{line || '\u00A0'}</p>
                ))}
            </div>
        </div>
    );
}

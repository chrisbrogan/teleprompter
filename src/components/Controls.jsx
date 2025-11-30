import React from 'react';
import { Play, Pause, Settings, Moon, Sun, Type, MoveVertical, Gauge } from 'lucide-react';

export function Controls({
    isPlaying,
    onTogglePlay,
    speed,
    onSpeedChange,
    fontSize,
    onFontSizeChange,
    margin,
    onMarginChange,
    theme,
    onToggleTheme,
    onReset
}) {
    const [isOpen, setIsOpen] = React.useState(true);

    if (!isOpen) {
        return (
            <button
                className="controls-toggle"
                onClick={() => setIsOpen(true)}
                title="Show Controls"
            >
                <Settings size={24} />
            </button>
        );
    }

    return (
        <div className="controls-panel">
            <div className="controls-header">
                <h3>Controls</h3>
                <button className="close-btn" onClick={() => setIsOpen(false)}>×</button>
            </div>

            <div className="control-group">
                <button
                    className={`play-btn ${isPlaying ? 'playing' : ''}`}
                    onClick={onTogglePlay}
                >
                    {isPlaying ? <Pause size={24} /> : <Play size={24} />}
                    {isPlaying ? 'Pause (Space)' : 'Play (Space)'}
                </button>
            </div>

            <div className="control-group">
                <label>
                    <Gauge size={16} /> Speed: {speed}
                </label>
                <input
                    type="range"
                    min="1"
                    max="100"
                    value={speed}
                    onChange={(e) => onSpeedChange(Number(e.target.value))}
                />
            </div>

            <div className="control-group">
                <label>
                    <Type size={16} /> Font Size: {fontSize}px
                </label>
                <input
                    type="range"
                    min="20"
                    max="200"
                    value={fontSize}
                    onChange={(e) => onFontSizeChange(Number(e.target.value))}
                />
            </div>

            <div className="control-group">
                <label>
                    <MoveVertical size={16} /> Margin: {margin}%
                </label>
                <input
                    type="range"
                    min="0"
                    max="40"
                    value={margin}
                    onChange={(e) => onMarginChange(Number(e.target.value))}
                />
            </div>

            <div className="control-group actions">
                <button onClick={onToggleTheme} className="icon-btn" title="Toggle Theme">
                    {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                </button>
                <button onClick={onReset} className="text-btn">
                    Change Script
                </button>
            </div>
        </div>
    );
}

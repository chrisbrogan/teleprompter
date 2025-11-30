import React, { useState, useCallback } from 'react';
import { FileUpload } from './components/FileUpload';
import { TeleprompterDisplay } from './components/TeleprompterDisplay';
import { Controls } from './components/Controls';
import { ErrorBoundary } from './components/ErrorBoundary';
import { usePersistedState } from './hooks/usePersistedState';

function App() {
  const [text, setText] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);

  // Persisted settings
  const [speed, setSpeed] = usePersistedState('teleprompter-speed', 20);
  const [fontSize, setFontSize] = usePersistedState('teleprompter-fontSize', 60);
  const [margin, setMargin] = usePersistedState('teleprompter-margin', 10);
  const [theme, setTheme] = usePersistedState('teleprompter-theme', 'dark');

  const handleFileLoaded = useCallback((content) => {
    setText(content);
    setIsPlaying(false);
  }, []);

  const togglePlay = useCallback(() => {
    setIsPlaying(prev => !prev);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  }, [setTheme]);

  const reset = useCallback(() => {
    setText(null);
    setIsPlaying(false);
  }, []);

  // Apply theme to document root
  React.useEffect(() => {
    document.documentElement.classList.remove('light', 'dark');
    document.documentElement.classList.add(theme);
  }, [theme]);

  return (
    <ErrorBoundary>
      <div className={`app-container ${theme}`}>
        {!text ? (
          <FileUpload onFileLoaded={handleFileLoaded} />
        ) : (
          <>
            <TeleprompterDisplay
              text={text}
              isPlaying={isPlaying}
              speed={speed}
              fontSize={fontSize}
              margin={margin}
              onTogglePlay={togglePlay}
            />
            <Controls
              isPlaying={isPlaying}
              onTogglePlay={togglePlay}
              speed={speed}
              onSpeedChange={setSpeed}
              fontSize={fontSize}
              onFontSizeChange={setFontSize}
              margin={margin}
              onMarginChange={setMargin}
              theme={theme}
              onToggleTheme={toggleTheme}
              onReset={reset}
            />
          </>
        )}
      </div>
    </ErrorBoundary>
  );
}

export default App;

import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
    const [currentTab, setCurrentTab] = useState('home'); // home, guide, reading, dictionary, experiments, characters, mindmap, scenarios, tools
    const [currentChapterId, setCurrentChapterId] = useState('chap-1');
    const [filterChapterId, setFilterChapterId] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [isDarkMode, setIsDarkMode] = useState(() => {
        if (typeof window !== 'undefined') {
            return localStorage.getItem('theme') === 'dark' ||
                (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches);
        }
        return false;
    });

    // Toggle Dark Mode
    useEffect(() => {
        const root = window.document.documentElement;
        if (isDarkMode) {
            root.classList.add('dark');
            localStorage.setItem('theme', 'dark');
        } else {
            root.classList.remove('dark');
            localStorage.setItem('theme', 'light');
        }
    }, [isDarkMode]);

    const toggleDarkMode = () => setIsDarkMode(prev => !prev);

    // Navigate to specific chapter reading view
    const navigateToChapter = (chapterId) => {
        setCurrentChapterId(chapterId);
        setCurrentTab('reading');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const store = {
        currentTab, setCurrentTab,
        currentChapterId, setCurrentChapterId,
        filterChapterId, setFilterChapterId,
        searchQuery, setSearchQuery,
        isDarkMode, toggleDarkMode,
        navigateToChapter
    };

    return (
        <AppContext.Provider value={store}>
            {children}
        </AppContext.Provider>
    );
};

export const useAppContext = () => useContext(AppContext);

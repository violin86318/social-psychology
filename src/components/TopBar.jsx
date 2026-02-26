import React, { useState } from 'react';
import { Search, Sun, Moon, ArrowUp, Menu } from 'lucide-react';
import { useAppContext } from '../AppContext';

const TopBar = ({ toggleSidebar }) => {
    const { isDarkMode, toggleDarkMode, searchQuery, setSearchQuery } = useAppContext();

    const handleSearch = (e) => {
        setSearchQuery(e.target.value);
    };

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <header className="sticky top-0 z-40 w-full bg-paper/80 backdrop-blur-md border-b border-border transition-colors duration-300">
            <div className="flex items-center justify-between px-4 sm:px-6 h-16">
                {/* Left Side: Mobile Menu & Title */}
                <div className="flex items-center gap-4">
                    {toggleSidebar && (
                        <button
                            onClick={toggleSidebar}
                            className="p-2 md:hidden text-secondary hover:text-primary transition-colors"
                            aria-label="Toggle Sidebar"
                        >
                            <Menu size={24} />
                        </button>
                    )}

                    <div className="flex items-center gap-2">
                        <span className="text-xl">📖</span>
                        <h1 className="font-sans font-bold text-lg sm:text-xl text-primary truncate hidden sm:block">
                            社会心理学 · 阅读伴侣
                        </h1>
                        <h1 className="font-sans font-bold text-lg text-primary sm:hidden">
                            阅读伴侣
                        </h1>
                    </div>
                </div>

                {/* Center: Search */}
                <div className="flex-1 max-w-md px-4 hidden md:block">
                    <div className="relative group">
                        <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-secondary group-focus-within:text-accent-blue">
                            <Search size={18} />
                        </div>
                        <input
                            type="text"
                            className="block w-full pl-10 pr-3 py-2 border border-border rounded-full bg-card text-sm text-primary placeholder-secondary focus:ring-2 focus:ring-accent-blue/50 focus:border-accent-blue outline-none transition-all shadow-sm"
                            placeholder="搜索概念、实验名、人名..."
                            value={searchQuery}
                            onChange={handleSearch}
                        />
                    </div>
                </div>

                {/* Right Side: Actions */}
                <div className="flex items-center gap-2 sm:gap-4">
                    <button
                        onClick={toggleDarkMode}
                        className="p-2 text-secondary hover:text-accent-yellow transition-colors rounded-full hover:bg-muted"
                        aria-label="Toggle Dark Mode"
                        title="切换深色/浅色模式"
                    >
                        {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
                    </button>

                    <button
                        onClick={scrollToTop}
                        className="p-2 text-secondary hover:text-primary transition-colors rounded-full hover:bg-muted hidden sm:block"
                        aria-label="Scroll to top"
                        title="回到顶部"
                    >
                        <ArrowUp size={20} />
                    </button>
                </div>
            </div>

            {/* Mobile Search - Visible only on small screens */}
            <div className="px-4 pb-3 md:hidden">
                <div className="relative">
                    <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-secondary">
                        <Search size={16} />
                    </div>
                    <input
                        type="text"
                        className="block w-full pl-10 pr-3 py-1.5 border border-border rounded-full bg-card text-sm text-primary placeholder-secondary outline-none shadow-sm"
                        placeholder="搜索概念、实验名、人名..."
                        value={searchQuery}
                        onChange={handleSearch}
                    />
                </div>
            </div>
        </header>
    );
};

export default TopBar;

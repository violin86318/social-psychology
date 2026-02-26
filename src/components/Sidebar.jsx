import React from 'react';
import { bookStructure } from '../data/chapters';
import { useAppContext } from '../AppContext';
import clsx from 'clsx';
import { X, BookOpen, CheckCircle2, Circle } from 'lucide-react';

const Sidebar = ({ isOpen, toggleSidebar }) => {
    const { currentChapterId, navigateToChapter } = useAppContext();

    // A simple simulated reading progress logic purely visual based on index
    const getChapterProgress = (chapterId) => {
        // Chap 1-3: Read, Chap 4: Current, Chap 5+: Unread
        const chapNum = parseInt(chapterId.replace('chap-', ''), 10);
        if (chapNum < 4) return 'read';
        if (chapterId === currentChapterId) return 'current';
        return 'unread';
    };

    return (
        <>
            {/* Mobile Backdrop */}
            {isOpen && (
                <div
                    className="fixed inset-0 z-40 bg-black/50 md:hidden transition-opacity"
                    onClick={toggleSidebar}
                />
            )}

            {/* Sidebar Content */}
            <aside
                className={clsx(
                    "fixed top-0 left-0 z-50 h-screen w-72 bg-card border-r border-border overflow-y-auto transition-transform duration-300 ease-in-out md:translate-x-0 md:sticky md:top-16 md:h-[calc(100vh-4rem)]",
                    {
                        "translate-x-0": isOpen,
                        "-translate-x-full": !isOpen
                    }
                )}
            >
                <div className="p-4 md:hidden flex justify-between items-center border-b border-border">
                    <span className="font-sans font-bold text-primary flex items-center gap-2">
                        <BookOpen size={18} className="text-accent-blue" /> 全书目录
                    </span>
                    <button onClick={toggleSidebar} className="text-secondary hover:text-primary">
                        <X size={20} />
                    </button>
                </div>

                <nav className="p-4 pt-6 space-y-6">
                    {bookStructure.map((part) => (
                        <div key={part.id} className="space-y-2">
                            <h3 className="font-sans font-bold text-sm text-secondary uppercase tracking-wider mb-2">
                                {part.title}
                                <span className="block text-xs font-normal text-secondary opacity-70 mt-0.5">
                                    {part.subtitle}
                                </span>
                            </h3>
                            <ul className="space-y-1 pl-1">
                                {part.chapters.map((chapter) => {
                                    const progress = getChapterProgress(chapter.id);
                                    const isCurrent = currentChapterId === chapter.id;

                                    return (
                                        <li key={chapter.id}>
                                            <button
                                                onClick={() => {
                                                    navigateToChapter(chapter.id);
                                                    if (window.innerWidth < 768) toggleSidebar();
                                                }}
                                                className={clsx(
                                                    "w-full text-left px-3 py-2 rounded-md transition-colors font-serif text-sm flex items-start gap-3 group relative overflow-hidden",
                                                    {
                                                        "bg-accent-blue/10 text-accent-blue font-bold": isCurrent,
                                                        "hover:bg-muted text-primary": !isCurrent
                                                    }
                                                )}
                                            >
                                                {isCurrent && (
                                                    <span className="absolute left-0 top-0 bottom-0 w-1 bg-accent-blue rounded-r-full" />
                                                )}

                                                <div className="mt-0.5 flex-shrink-0">
                                                    {progress === 'read' && <CheckCircle2 size={16} className="text-accent-green opacity-70" />}
                                                    {progress === 'current' && <Circle size={16} className="text-accent-blue fill-accent-blue/20" />}
                                                    {progress === 'unread' && <Circle size={16} className="text-secondary opacity-40 group-hover:opacity-70" />}
                                                </div>
                                                <span className="leading-snug">{chapter.title}</span>
                                            </button>
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>
                    ))}
                </nav>
            </aside>
        </>
    );
};

export default Sidebar;

import React, { useRef, useEffect } from 'react';
import { useAppContext } from '../AppContext';
import clsx from 'clsx';
import { Home, AlignLeft, BookOpen, Search, FlaskConical, Users, GitMerge, Lightbulb, Wrench } from 'lucide-react';

const tabs = [
    { id: 'home', label: '首页', icon: Home },
    { id: 'guide', label: '全书导读', icon: AlignLeft },
    { id: 'reading', label: '逐章精读', icon: BookOpen },
    { id: 'dictionary', label: '概念词典', icon: Search },
    { id: 'experiments', label: '实验图鉴', icon: FlaskConical },
    { id: 'characters', label: '人物档案', icon: Users },
    { id: 'mindmap', label: '思维导图', icon: GitMerge },
    { id: 'scenarios', label: '生活应用', icon: Lightbulb },
    { id: 'tools', label: '读书工具箱', icon: Wrench },
];

const TabNav = () => {
    const { currentTab, setCurrentTab } = useAppContext();
    const navRef = useRef(null);

    // Auto-scroll logic for horizontal nav centrally aligning active item on small screens
    useEffect(() => {
        if (!navRef.current) return;
        const activeBtn = navRef.current.querySelector('[data-active="true"]');
        if (activeBtn) {
            activeBtn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
        }
    }, [currentTab]);

    return (
        <div className="sticky top-[4rem] md:top-16 z-30 w-full bg-paper/95 backdrop-blur border-b border-border shadow-sm">
            <nav
                ref={navRef}
                className="flex overflow-x-auto no-scrollbar max-w-7xl mx-auto px-2 sm:px-6"
                aria-label="Tabs"
            >
                <ul className="flex flex-nowrap min-w-full">
                    {tabs.map((tab) => {
                        const Icon = tab.icon;
                        const isActive = currentTab === tab.id;

                        return (
                            <li key={tab.id}>
                                <button
                                    data-active={isActive}
                                    onClick={() => setCurrentTab(tab.id)}
                                    className={clsx(
                                        "flex items-center gap-2 px-4 py-3 whitespace-nowrap text-sm font-sans font-medium transition-all border-b-2 relative",
                                        {
                                            "border-accent-blue text-accent-blue": isActive,
                                            "border-transparent text-secondary hover:text-primary hover:border-border": !isActive
                                        }
                                    )}
                                >
                                    <Icon size={16} className={clsx({ "text-accent-blue": isActive })} />
                                    {tab.label}

                                    {/* Active highlight background dot/pill effect purely visual */}
                                    {isActive && (
                                        <span className="absolute inset-x-0 -bottom-[2px] h-[2px] bg-accent-blue shadow-[0_0_8px_rgba(37,99,235,0.8)]" />
                                    )}
                                </button>
                            </li>
                        );
                    })}
                </ul>
            </nav>
        </div>
    );
};

export default TabNav;

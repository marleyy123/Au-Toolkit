import React from 'react';
import { useTheme } from '../context/ThemeContext';

export interface FormCategoryTab {
  id: string;
  label: string;
  icon?: React.ReactNode;
  badge?: string | number;
}

interface FormCategoryTabsProps {
  tabs: FormCategoryTab[];
  activeTab: string;
  onChange: (id: string) => void;
  className?: string;
}

export const FormCategoryTabs: React.FC<FormCategoryTabsProps> = ({
  tabs,
  activeTab,
  onChange,
  className = '',
}) => {
  const { isDark } = useTheme();
  return (
    <div
      className={`flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl border ${
        isDark
          ? 'bg-slate-900/90 border-slate-800'
          : 'bg-slate-100/80 border-slate-200'
      } ${className}`}
      role="tablist"
    >
      {tabs.map((tab) => {
        const isActive = tab.id === activeTab;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(tab.id)}
            className={`flex-1 min-w-[90px] px-3 py-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer select-none ${
              isActive
                ? 'bg-purple-600 text-white shadow-sm'
                : isDark
                ? 'text-slate-300 hover:bg-slate-800 hover:text-white'
                : 'text-slate-600 hover:bg-white hover:text-slate-900'
            }`}
          >
            {tab.icon}
            <span>{tab.label}</span>
            {tab.badge !== undefined && tab.badge !== '' && (
              <span
                className={`px-1.5 py-0.5 rounded-full text-[10px] leading-none ${
                  isActive
                    ? 'bg-white/20 text-white'
                    : isDark
                    ? 'bg-slate-800 text-slate-400'
                    : 'bg-slate-200 text-slate-600'
                }`}
              >
                {tab.badge}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
};

interface FormCategoryCardProps {
  title: string;
  subtitle?: string;
  icon?: React.ReactNode;
  rightElement?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

export const FormCategoryCard: React.FC<FormCategoryCardProps> = ({
  title,
  subtitle,
  icon,
  rightElement,
  children,
  className = '',
}) => {
  const { isDark } = useTheme();
  return (
    <div
      className={`${
        isDark
          ? 'bg-slate-900 border-slate-800 text-slate-100'
          : 'bg-white border-slate-200 text-slate-800'
      } border rounded-xl p-4 space-y-3 shadow-xs transition-colors ${className}`}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          {icon}
          <div>
            <h3 className={`text-xs font-black uppercase tracking-wider ${isDark ? 'text-slate-200' : 'text-slate-700'}`}>
              {title}
            </h3>
            {subtitle && (
              <p className={`text-[10px] ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                {subtitle}
              </p>
            )}
          </div>
        </div>
        {rightElement}
      </div>
      {children}
    </div>
  );
};


import React, { ReactNode } from 'react';
import { Handle, Position } from 'reactflow';
import { motion } from 'motion/react';

interface BaseNodeProps {
  title: string;
  subtitle: string;
  icon: ReactNode;
  color: 'emerald' | 'blue' | 'amber' | 'indigo' | 'slate';
  selected?: boolean;
  children?: ReactNode;
  isStart?: boolean;
  isEnd?: boolean;
}

/**
 * Mappings for dynamic colors to ensure Tailwind CSS properly detects these classes.
 * Using a constant mapping is a best practice for engineering maturity when working with dynamic UI themes.
 */
const COLOR_CLASSES = {
  emerald: {
    border: 'border-emerald-500',
    shadow: 'shadow-[0_0_20px_rgba(16,185,129,0.3)]',
    bg: 'bg-emerald-500',
    bgSoft: 'bg-emerald-500/10',
    text: 'text-emerald-500',
    borderSoft: 'border-emerald-500/20',
  },
  blue: {
    border: 'border-blue-500',
    shadow: 'shadow-[0_0_20px_rgba(59,130,246,0.3)]',
    bg: 'bg-blue-500',
    bgSoft: 'bg-blue-500/10',
    text: 'text-blue-500',
    borderSoft: 'border-blue-500/20',
  },
  amber: {
    border: 'border-amber-500',
    shadow: 'shadow-[0_0_20px_rgba(245,158,11,0.3)]',
    bg: 'bg-amber-500',
    bgSoft: 'bg-amber-500/10',
    text: 'text-amber-500',
    borderSoft: 'border-amber-500/20',
  },
  indigo: {
    border: 'border-indigo-500',
    shadow: 'shadow-[0_0_20px_rgba(99,102,241,0.3)]',
    bg: 'bg-indigo-500',
    bgSoft: 'bg-indigo-500/10',
    text: 'text-indigo-400',
    borderSoft: 'border-indigo-500/20',
  },
  slate: {
    border: 'border-slate-500',
    shadow: 'shadow-[0_0_20px_rgba(100,116,139,0.3)]',
    bg: 'bg-slate-500',
    bgSoft: 'bg-slate-500/10',
    text: 'text-slate-400',
    borderSoft: 'border-slate-500/20',
  }
};

/**
 * BaseNode: A standardized wrapper for all workflow nodes.
 * Features a professional dark-theme card with custom handle logic and entry animations.
 */
export const BaseNode = ({ 
  title, 
  subtitle, 
  icon, 
  color, 
  selected, 
  children,
  isStart,
  isEnd 
}: BaseNodeProps) => {
  const theme = COLOR_CLASSES[color];

  return (
    <motion.div
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className={`
        relative min-w-[200px] bg-slate-900 border-2 rounded-2xl overflow-hidden transition-all duration-300
        ${selected ? `${theme.border} ${theme.shadow}` : 'border-slate-800 shadow-xl'}
        hover:border-slate-700
      `}
    >
      {!isStart && (
        <Handle
          type="target"
          position={Position.Top}
          className="!w-3 !h-3 !bg-slate-700 !border-2 !border-slate-900"
        />
      )}
      
      <div className={`h-1.5 w-full ${theme.bg}`} />
      
      <div className="p-4">
        <div className="flex items-center gap-3 mb-3">
          <div className={`p-2 rounded-xl ${theme.bgSoft} ${theme.text} border ${theme.borderSoft} shadow-inner`}>
            {icon}
          </div>
          <div>
            <div className={`text-[10px] font-bold ${theme.text} uppercase tracking-widest leading-none mb-1`}>
              {subtitle}
            </div>
            <div className="text-sm font-bold text-slate-100 truncate max-w-[140px]">
              {title}
            </div>
          </div>
        </div>
        
        {children && <div className="mt-2 pt-3 border-t border-slate-800/50">{children}</div>}
      </div>

      {!isEnd && (
        <Handle
          type="source"
          position={Position.Bottom}
          className="!w-3 !h-3 !bg-slate-700 !border-2 !border-slate-900"
        />
      )}
    </motion.div>
  );
};

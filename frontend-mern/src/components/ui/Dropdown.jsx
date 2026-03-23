import { forwardRef } from 'react';
import { cn } from '../../utils/utils';

export const Dropdown = forwardRef(({ 
  children, 
  isOpen, 
  className,
  align = 'right',
  width = 'w-80'
}, ref) => {
  if (!isOpen) return null;

  return (
    <div
      ref={ref}
      onClick={(e) => e.stopPropagation()}
      onMouseDown={(e) => e.stopPropagation()}
      className={cn(
        'absolute top-full mt-2 z-[100]',
        align === 'right' && 'right-0',
        align === 'left' && 'left-0',
        width,
        'animate-in fade-in slide-in-from-top-2 duration-200'
      )}
    >
      <div className={cn(
        'bg-card rounded-xl shadow-xl border border-border/50',
        'backdrop-blur-md overflow-hidden',
        className
      )}>
        {children}
      </div>
    </div>
  );
});

Dropdown.displayName = 'Dropdown';

export function DropdownItem({ 
  children, 
  onClick, 
  icon: Icon,
  danger = false,
  disabled = false,
  className 
}) {
  const handleClick = (e) => {
    if (disabled) return;
    e.stopPropagation();
    if (onClick) onClick();
  };

  return (
    <button
      onClick={handleClick}
      disabled={disabled}
      onMouseDown={(e) => e.stopPropagation()}
      className={cn(
        'w-full flex items-center gap-3 px-4 py-3 text-sm transition-colors cursor-pointer',
        'hover:bg-muted/50 disabled:opacity-50 disabled:cursor-not-allowed',
        danger ? 'text-destructive hover:bg-destructive/10' : 'text-foreground hover:bg-muted/30',
        className
      )}
    >
      {Icon && <Icon className="w-4 h-4" />}
      {children}
    </button>
  );
}

export function DropdownSeparator() {
  return <div className="h-px bg-border/50 my-1" />;
}

export function DropdownHeader({ children, className }) {
  return (
    <div className={cn('px-4 py-3 border-b border-border/20', className)}>
      {children}
    </div>
  );
}

export function DropdownFooter({ children, className }) {
  return (
    <div className={cn('px-4 py-3 border-t border-border/20', className)}>
      {children}
    </div>
  );
}

"use client";

import React, { forwardRef } from "react";

// 1. Button Primitive
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", size = "md", className = "", children, ...props }, ref) => {
    const base =
      "inline-flex items-center justify-center font-medium rounded-[2px] editorial-transition disabled:opacity-50 disabled:cursor-not-allowed select-none min-h-[44px]";

    const sizes = {
      sm: "px-2.5 py-1 text-xs",
      md: "px-3.5 py-1.5 text-xs font-semibold",
      lg: "px-4 py-2 text-sm font-semibold",
    };

    const variants = {
      primary: "bg-[var(--action)] hover:bg-[var(--action-hover)] active:bg-[var(--action-active)] text-[var(--action-text)] border border-transparent",
      secondary: "bg-[var(--surface-selected)] hover:bg-[var(--surface-hover)] text-[var(--text)] border border-[var(--line-strong)]",
      outline: "bg-[var(--surface)] hover:bg-[var(--surface-hover)] text-[var(--text)] border border-[var(--line)] hover:border-[var(--olive)]",
      ghost: "bg-transparent hover:bg-[var(--surface-hover)] text-[var(--text-secondary)] hover:text-[var(--text)]",
      danger: "bg-[var(--risk-high-bg)] hover:opacity-90 text-[var(--risk-high-text)] border border-[var(--risk-high-text)]/40",
    };

    return (
      <button ref={ref} className={`${base} ${sizes[size]} ${variants[variant]} ${className}`} {...props}>
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";

// 2. Input Primitive
export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, helperText, className = "", id, ...props }, ref) => {
    const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, "-") : undefined);
    return (
      <div className="space-y-1">
        {label && (
          <label htmlFor={inputId} className="block text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wider">
            {label}
          </label>
        )}
        <input
          id={inputId}
          ref={ref}
          className={`w-full px-3 py-2 bg-[var(--surface)] border ${
            error ? "border-[var(--risk-high-text)]" : "border-[var(--line-strong)] focus:border-[var(--olive)]"
          } rounded-[2px] text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] editorial-transition min-h-[44px] ${className}`}
          {...props}
        />
        {error && <p className="text-[12px] text-[var(--risk-high-text)] font-medium">{error}</p>}
        {helperText && !error && <p className="text-[12px] text-[var(--text-muted)]">{helperText}</p>}
      </div>
    );
  }
);
Input.displayName = "Input";

// 3. Select Primitive
export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, error, className = "", children, id, ...props }, ref) => {
    const selectId = id || (label ? label.toLowerCase().replace(/\s+/g, "-") : undefined);
    return (
      <div className="space-y-1">
        {label && (
          <label htmlFor={selectId} className="block text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wider">
            {label}
          </label>
        )}
        <select
          id={selectId}
          ref={ref}
          className={`w-full px-3 py-2 bg-[var(--surface)] border ${
            error ? "border-[var(--risk-high-text)]" : "border-[var(--line-strong)] focus:border-[var(--olive)]"
          } rounded-[2px] text-sm text-[var(--text)] editorial-transition min-h-[44px] ${className}`}
          {...props}
        >
          {children}
        </select>
        {error && <p className="text-[12px] text-[var(--risk-high-text)] font-medium">{error}</p>}
      </div>
    );
  }
);
Select.displayName = "Select";

// 4. Badge Primitive
export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "verified" | "corpus" | "unverified" | "neutral" | "high" | "medium" | "low";
}

export const Badge: React.FC<BadgeProps> = ({ variant = "neutral", className = "", children, ...props }) => {
  const base = "inline-flex items-center px-2 py-0.5 rounded-[2px] text-[12px] font-medium uppercase tracking-[0.14em] border";
  const styles = {
    verified: "bg-[var(--verified-bg)] text-[var(--verified-text)] border-[var(--verified-text)]/30",
    corpus: "bg-[var(--risk-moderate-bg)] text-[var(--risk-moderate-text)] border-[var(--risk-moderate-text)]/30",
    unverified: "bg-[var(--risk-high-bg)] text-[var(--risk-high-text)] border-[var(--risk-high-text)]/30",
    neutral: "bg-[var(--surface-raised)] text-[var(--text-secondary)] border-[var(--line)]",
    high: "bg-[var(--risk-high-bg)] text-[var(--risk-high-text)] border-[var(--risk-high-text)]/30",
    medium: "bg-[var(--risk-moderate-bg)] text-[var(--risk-moderate-text)] border-[var(--risk-moderate-text)]/30",
    low: "bg-[var(--verified-bg)] text-[var(--verified-text)] border-[var(--verified-text)]/30",
  };

  return (
    <span className={`${base} ${styles[variant]} ${className}`} {...props}>
      {children}
    </span>
  );
};

// 5. Tabs Primitive
export interface TabsProps {
  tabs: Array<{ id: string; label: string }>;
  activeTab: string;
  onChange: (id: string) => void;
  className?: string;
}

export const Tabs: React.FC<TabsProps> = ({ tabs, activeTab, onChange, className = "" }) => {
  return (
    <div className={`flex items-center space-x-1 border-b border-[var(--line)] ${className}`}>
      {tabs.map((tab) => {
        const active = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onChange(tab.id)}
            className={`px-3 py-2 text-xs font-semibold border-b-2 transition-all -mb-px ${
              active
                ? "border-[var(--olive)] text-[var(--text)]"
                : "border-transparent text-[var(--text-secondary)] hover:text-[var(--text)] hover:border-[var(--line-strong)]"
            }`}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
};

// 6. Table Primitives
export const Table: React.FC<React.TableHTMLAttributes<HTMLTableElement>> = ({ className = "", children, ...props }) => (
  <div className="w-full overflow-x-auto border border-[var(--line)] rounded-[2px] bg-[var(--surface)]">
    <table className={`w-full text-left text-xs ${className}`} {...props}>
      {children}
    </table>
  </div>
);

export const TableHeader: React.FC<React.HTMLAttributes<HTMLTableSectionElement>> = ({ className = "", children, ...props }) => (
  <thead className={`bg-[var(--surface-raised)] border-b border-[var(--line)] text-[var(--text-secondary)] uppercase text-[12px] font-semibold tracking-wider ${className}`} {...props}>
    {children}
  </thead>
);

export const TableRow: React.FC<React.HTMLAttributes<HTMLTableRowElement>> = ({ className = "", children, ...props }) => (
  <tr className={`border-b border-[var(--line)] last:border-b-0 hover:bg-[var(--surface-hover)] transition-colors ${className}`} {...props}>
    {children}
  </tr>
);

export const TableCell: React.FC<React.TdHTMLAttributes<HTMLTableCellElement>> = ({ className = "", children, ...props }) => (
  <td className={`p-3 text-[var(--text)] tabular-nums ${className}`} {...props}>
    {children}
  </td>
);

// 7. EmptyState Primitive
export interface EmptyStateProps {
  title: string;
  description: string;
  action?: React.ReactNode;
}

export const EmptyState: React.FC<EmptyStateProps> = ({ title, description, action }) => (
  <div className="p-8 text-center border border-dashed border-[var(--line-strong)] rounded-[2px] bg-[var(--surface)] space-y-2">
    <h3 className="text-xl font-normal text-[var(--text)]">{title}</h3>
    <p className="text-xs text-[var(--text-secondary)] max-w-sm mx-auto leading-relaxed">{description}</p>
    {action && <div className="pt-3">{action}</div>}
  </div>
);

// 8. Skeleton Primitive
export const Skeleton: React.FC<{ className?: string }> = ({ className = "" }) => (
  <div className={`bg-[var(--surface-raised)] rounded-[2px] animate-pulse ${className}`} />
);

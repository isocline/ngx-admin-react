import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { NbIcon, NbOptionList } from '../lib/nb';
import { NbSelect as NbSelectTag } from '../lib/nb';

export interface SelectOption {
  value: string;
  label: ReactNode;
}

interface NbSelectProps {
  selected: string;
  options: SelectOption[];
  onChange: (value: string) => void;
  status?: string;
  size?: 'tiny' | 'small' | 'medium' | 'large' | 'giant' | string;
  shape?: string;
  appearance?: string;
  placeholder?: string;
  className?: string;
  fullWidth?: boolean;
  disabled?: boolean;
  style?: CSSProperties;
  ariaLabel?: string;
}

export function NbSelect({
  selected,
  options,
  onChange,
  status = 'basic',
  size = 'medium',
  shape = 'rectangle',
  appearance = 'outline',
  placeholder = 'Select',
  className = '',
  fullWidth = false,
  disabled = false,
  style,
  ariaLabel,
}: NbSelectProps) {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [pos, setPos] = useState({ top: 0, left: 0, width: 0, placement: 'bottom' as 'bottom' | 'top' });

  const selectedOption = options.find((o) => o.value === selected);

  const updatePosition = () => {
    const rect = buttonRef.current?.getBoundingClientRect();
    if (!rect) return;
    const listHeight = Math.max(42, options.length * 42);
    const spaceBelow = window.innerHeight - rect.bottom;
    const placement = spaceBelow < listHeight + 16 ? 'top' : 'bottom';
    setPos({
      top: placement === 'bottom' ? rect.bottom + 8 : rect.top - listHeight - 8,
      left: rect.left,
      width: rect.width,
      placement,
    });
  };

  useLayoutEffect(() => {
    if (open) updatePosition();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onDocClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (buttonRef.current?.contains(target)) return;
      if (target.closest?.('nb-option-list')) return;
      setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const onScroll = () => updatePosition();
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onKey);
    window.addEventListener('resize', onScroll);
    window.addEventListener('scroll', onScroll, true);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onScroll);
      window.removeEventListener('scroll', onScroll, true);
    };
  }, [open, options.length]);

  const selectValue = (value: string) => {
    onChange(value);
    setOpen(false);
  };

  return (
    <>
      <NbSelectTag
        status={status}
        className={`appearance-${appearance} size-${size} status-${status} shape-${shape} nb-transition${fullWidth ? ' full-width' : ''}${open ? ' open' : ''}${disabled ? ' disabled' : ''} ${className}`.trim()}
        style={style}
      >
        <button
          ref={buttonRef}
          type="button"
          className={`select-button ${open ? pos.placement : ''}`}
          onClick={() => !disabled && setOpen((v) => !v)}
          disabled={disabled}
          aria-label={ariaLabel}
          aria-expanded={open}
          aria-haspopup="listbox"
        >
          <span>{selectedOption ? selectedOption.label : placeholder}</span>
          <NbIcon icon="chevron-down-outline" pack="nebular-essentials" aria-hidden="true" />
        </button>
      </NbSelectTag>
      {open &&
        createPortal(
          <div className="cdk-overlay-container">
            <div dir="ltr" className="cdk-overlay-connected-position-bounding-box">
              <div
                id="cdk-overlay-select"
                className="cdk-overlay-pane ngx-select-overlay"
                style={{ top: pos.top, left: pos.left }}
              >
                <NbOptionList className={`size-${size} position-${pos.placement}`} style={{ width: pos.width }}>
                  <ul className="option-list" role="listbox">
                    {options.map((option) => (
                      <nb-option
                        key={option.value}
                        tabIndex={-1}
                        className={`ngx-scope-nb-option nb-transition${option.value === selected ? ' selected' : ''}`}
                        onClick={() => selectValue(option.value)}
                        onKeyDown={(e: any) => {
                          if (e.key === 'Enter' || e.key === ' ') selectValue(option.value);
                        }}
                      >
                        {option.label}
                      </nb-option>
                    ))}
                  </ul>
                </NbOptionList>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}

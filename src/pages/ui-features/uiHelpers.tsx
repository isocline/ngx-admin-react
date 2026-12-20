import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { NbIcon, NbSearch } from '../../lib/nb';

let activeSearchClose: (() => void) | null = null;

export function SearchDemo({
  type,
  tag,
  placeholder = 'Search...',
  hint = 'Hit enter to search',
}: {
  type: string;
  tag?: string;
  placeholder?: string;
  hint?: string;
}) {
  const [everOpened, setEverOpened] = useState(false);
  const [show, setShow] = useState(false);
  const [term, setTerm] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const showRef = useRef(false);
  const openTimer = useRef<number | null>(null);
  const closeTimer = useRef<number | null>(null);
  const typeRef = useRef(type);

  const getLayout = () => document.querySelector('nb-layout');

  const clearTimers = () => {
    if (openTimer.current !== null) {
      window.clearTimeout(openTimer.current);
      openTimer.current = null;
    }
    if (closeTimer.current !== null) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };

  const close = useCallback(() => {
    clearTimers();
    const layout = getLayout();
    layout?.classList.remove('with-search');
    setShow(false);
    showRef.current = false;
    if (activeSearchClose === close) activeSearchClose = null;
    closeTimer.current = window.setTimeout(() => {
      getLayout()?.classList.remove(typeRef.current);
      closeTimer.current = null;
    }, 500);
    window.setTimeout(() => {
      if (!showRef.current) buttonRef.current?.focus();
    }, 0);
  }, []);

  const open = () => {
    if (activeSearchClose && activeSearchClose !== close) {
      activeSearchClose();
    }
    clearTimers();
    setTerm('');
    setEverOpened(true);
    setShow(false);
    showRef.current = false;
    activeSearchClose = close;
    const layout = getLayout();
    layout?.classList.add(typeRef.current);
    openTimer.current = window.setTimeout(() => {
      getLayout()?.classList.add('with-search');
      setShow(true);
      showRef.current = true;
      openTimer.current = null;
    }, 0);
  };

  useEffect(() => {
    return () => {
      clearTimers();
      const layout = getLayout();
      layout?.classList.remove('with-search');
      layout?.classList.remove(typeRef.current);
      if (activeSearchClose === close) activeSearchClose = null;
    };
  }, [close]);

  useEffect(() => {
    if (show) {
      inputRef.current?.focus();
    }
  }, [show]);

  return (
    <NbSearch type={type} tag={tag ?? type}>
      <button
        ref={buttonRef}
        {...({ nbbutton: '', ghost: '' } as Record<string, unknown>)}
        className="start-search appearance-ghost size-medium shape-rectangle icon-start icon-end status-basic nb-transition"
        aria-disabled="false"
        tabIndex={0}
        onClick={open}
      >
        <NbIcon icon="search-outline" pack="nebular-essentials" />
      </button>
      {everOpened &&
        createPortal(
          <div className="cdk-overlay-container" dir="ltr">
            <div className="cdk-overlay-connected-position-bounding-box">
              <div className="cdk-overlay-pane">
                <nb-search-field
                  className={`ngx-scope-nb-search-field ${type}${
                    show ? ' show' : ''
                  }`}
                >
                  <div
                    className="search"
                    onKeyUp={(event) => {
                      if (event.key === 'Escape') close();
                    }}
                  >
                    <button
                      {...({ nbbutton: '', ghost: '' } as Record<string, unknown>)}
                      type="button"
                      className="close-button appearance-ghost size-medium shape-rectangle icon-start icon-end status-basic nb-transition"
                      aria-disabled="false"
                      tabIndex={0}
                      onClick={close}
                    >
                      <NbIcon icon="close-outline" pack="nebular-essentials" />
                    </button>
                    <div className="form-wrapper">
                      <form
                        className="form"
                        noValidate
                        onSubmit={(event) => {
                          event.preventDefault();
                          if (term.trim()) close();
                        }}
                      >
                        <div className="form-content">
                          <input
                            ref={inputRef}
                            className="search-input"
                            autoComplete="off"
                            placeholder={placeholder}
                            tabIndex={-1}
                            value={term}
                            onChange={(event) => setTerm(event.target.value)}
                            onBlur={() => {
                              if (showRef.current) {
                                window.setTimeout(() => {
                                  if (showRef.current) inputRef.current?.focus();
                                }, 0);
                              }
                            }}
                          />
                        </div>
                        <span className="info">{hint}</span>
                      </form>
                    </div>
                  </div>
                </nb-search-field>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </NbSearch>
  );
}

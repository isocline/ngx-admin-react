import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import {
  NbAlert,
  NbButton,
  NbCard,
  NbCardBody,
  NbCardHeader,
  NbIcon,
  NbProgressBar,
  NbSpinner,
  NbTabs,
} from '../../lib/nb';

/* -------------------------------------------------------------------------- */
/* Shared helpers                                                             */
/* -------------------------------------------------------------------------- */

function formatDate(value: Date): string {
  return value.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function formatTime(value: Date): string {
  return value.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
}

function addDays(date: Date, days: number): Date {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

function monthStart(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

function monthEnd(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth() + 1, 0);
}

function sameDay(a: Date | undefined, b: Date | undefined): boolean {
  if (!a || !b) return false;
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

function startOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function getIsoWeek(date: Date): number {
  // Matches Nebular's ISO-like week numbering (Thursday-based).
  const target = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const dayNr = (target.getDay() + 6) % 7;
  target.setDate(target.getDate() - dayNr + 3);
  const firstThursday = new Date(target.getFullYear(), 0, 4);
  const firstDayNr = (firstThursday.getDay() + 6) % 7;
  firstThursday.setDate(firstThursday.getDate() - firstDayNr + 3);
  return 1 + Math.round((target.getTime() - firstThursday.getTime()) / (7 * 24 * 3600 * 1000));
}

function buttonClass(options: {
  appearance?: string;
  size?: string;
  status?: string;
  shape?: string;
  ghost?: boolean;
  fullWidth?: boolean;
  extra?: string;
} = {}): string {
  const {
    appearance = 'filled',
    size = 'medium',
    status = 'primary',
    shape = 'rectangle',
    ghost = false,
    fullWidth = false,
    extra = '',
  } = options;
  return [
    `appearance-${ghost ? 'ghost' : appearance}`,
    `size-${size}`,
    `shape-${shape}`,
    `status-${status}`,
    fullWidth ? 'full-width' : '',
    'nb-transition',
    extra,
  ]
    .filter(Boolean)
    .join(' ');
}

/* -------------------------------------------------------------------------- */
/* Alert                                                                      */
/* -------------------------------------------------------------------------- */

export function ExtraAlertPage() {
  const statuses = ['primary', 'success', 'info', 'warning', 'danger'];
  const accents: Record<string, string> = {
    primary: 'info',
    success: 'danger',
    info: 'warning',
    warning: 'danger',
    danger: 'primary',
  };
  return (
    <ngx-alert className="ngx-scope-ngx-alert">
      <div className="row">
        <div className="col-md-12 col-lg-4 col-xxxl-4">
          <NbCard>
            <NbCardHeader>Colored Alert</NbCardHeader>
            <NbCardBody>
              {statuses.map((status) => (
                <NbAlert key={status} status={status} className={`status-${status}`}>
                  You have been successfully authenticated!
                </NbAlert>
              ))}
            </NbCardBody>
          </NbCard>
        </div>
        <div className="col-md-12 col-lg-4 col-xxxl-4">
          <NbCard>
            <NbCardHeader>Outline Alert</NbCardHeader>
            <NbCardBody>
              {statuses.map((status) => (
                <NbAlert
                  key={status}
                  status="basic"
                  outline={status}
                  className={`status-basic outline-${status}`}
                >
                  You have been successfully authenticated!
                </NbAlert>
              ))}
            </NbCardBody>
          </NbCard>
        </div>
        <div className="col-md-12 col-lg-4 col-xxxl-4">
          <NbCard>
            <NbCardHeader>Accent Alert</NbCardHeader>
            <NbCardBody>
              {statuses.map((status) => (
                <NbAlert
                  key={status}
                  status={status}
                  accent={accents[status]}
                  className={`status-${status} accent-${accents[status]}`}
                >
                  You have been successfully authenticated!
                </NbAlert>
              ))}
            </NbCardBody>
          </NbCard>
        </div>
      </div>
    </ngx-alert>
  );
}

/* -------------------------------------------------------------------------- */
/* Progress bar                                                               */
/* -------------------------------------------------------------------------- */

function ProgressBar({
  value,
  status = 'basic',
  size = 'medium',
  displayValue = false,
  children,
}: {
  value: number;
  status?: string;
  size?: string;
  displayValue?: boolean;
  children?: ReactNode;
}) {
  const clamped = Math.max(0, Math.min(100, value));
  return (
    <NbProgressBar status={status} className={`size-${size} status-${status}`}>
      <div className="progress-container">
        <div className="progress-value" style={{ width: `${clamped}%` }}>
          {displayValue ? `${clamped}%` : children}
        </div>
      </div>
    </NbProgressBar>
  );
}

function InteractiveProgressBar() {
  const [value, setValue] = useState(25);
  const status = value <= 25 ? 'danger' : value <= 50 ? 'warning' : value <= 75 ? 'info' : 'success';
  return (
    <ngx-interactive-progress-bar className="ngx-scope-ngx-interactive-progress-bar">
      <NbCard>
        <NbCardHeader>Progress Bar Interactive</NbCardHeader>
        <NbCardBody>
          <div className="container">
            <ButtonGhost
              disabled={value <= 0}
              onClick={() => value > 0 && setValue(value - 25)}
              icon="minus"
            />
            <ProgressBar value={value} status={status} displayValue />
            <ButtonGhost
              disabled={value >= 100}
              onClick={() => value < 100 && setValue(value + 25)}
              icon="plus"
            />
          </div>
        </NbCardBody>
      </NbCard>
    </ngx-interactive-progress-bar>
  );
}

function ButtonGhost({ disabled, onClick, icon }: { disabled?: boolean; onClick: () => void; icon: string }) {
  return (
    <NbButton
      ghost=""
      status="basic"
      className={`${buttonClass({ ghost: true, status: 'basic' })}${disabled ? ' btn-disabled' : ''}`}
      disabled={disabled}
      onClick={onClick}
      aria-disabled={disabled ? true : undefined}
    >
      <NbIcon icon={icon} />
    </NbButton>
  );
}

export function ExtraProgressPage() {
  return (
    <ngx-progress-bar className="ngx-scope-ngx-progress-bar">
      <NbCard>
        <NbCardHeader>Progress Bar Status</NbCardHeader>
        <NbCardBody>
          <ProgressBar value={20} status="primary">primary</ProgressBar>
          <ProgressBar value={40} status="info">info</ProgressBar>
          <ProgressBar value={60} status="success">success</ProgressBar>
          <ProgressBar value={80} status="warning">warning</ProgressBar>
          <ProgressBar value={100} status="danger">danger</ProgressBar>
        </NbCardBody>
      </NbCard>

      <InteractiveProgressBar />

      <NbCard>
        <NbCardHeader>Progress Bar Size</NbCardHeader>
        <NbCardBody>
          <ProgressBar value={20} size="tiny">tiny</ProgressBar>
          <ProgressBar value={40} size="small">small</ProgressBar>
          <ProgressBar value={60} size="medium">medium (default)</ProgressBar>
          <ProgressBar value={80} size="large">large</ProgressBar>
          <ProgressBar value={100} size="giant">giant</ProgressBar>
        </NbCardBody>
      </NbCard>

      <NbCard>
        <NbCardHeader>Progress Bar Value</NbCardHeader>
        <NbCardBody>
          <ProgressBar value={40} status="primary" displayValue />
          <ProgressBar value={60} status="primary">Custom text</ProgressBar>
        </NbCardBody>
      </NbCard>
    </ngx-progress-bar>
  );
}

/* -------------------------------------------------------------------------- */
/* Spinner                                                                    */
/* -------------------------------------------------------------------------- */

function Spinner({ size = 'medium', status = 'primary', style }: { size?: string; status?: string; style?: CSSProperties }) {
  return (
    <NbSpinner className={`size-${size} status-${status}`} style={style}>
      <span className="spin-circle" />
    </NbSpinner>
  );
}

function SpinnerCard({ size = 'medium', status = 'primary' }: { size?: string; status?: string }) {
  return (
    <NbCard style={{ position: 'relative', overflow: 'hidden' }}>
      <NbCardBody>Some card content.</NbCardBody>
      <Spinner size={size} status={status} />
    </NbCard>
  );
}

function SpinnerSizes() {
  return (
    <ngx-spinner-sizes className="ngx-scope-ngx-spinner-sizes">
      {(['tiny', 'small', 'medium', 'large', 'giant'] as const).map((size) => (
        <SpinnerCard key={size} size={size} />
      ))}
    </ngx-spinner-sizes>
  );
}

function SpinnerColor() {
  return (
    <ngx-spinner-color className="ngx-scope-ngx-spinner-color">
      {(['primary', 'success', 'info', 'warning', 'danger'] as const).map((status) => (
        <SpinnerCard key={status} status={status} />
      ))}
    </ngx-spinner-color>
  );
}

function SpinnerInButtons() {
  const [loadingLargeGroup, setLoadingLargeGroup] = useState(false);
  const [loadingMediumGroup, setLoadingMediumGroup] = useState(false);
  const largeTimer = useRef<number | undefined>(undefined);
  const mediumTimer = useRef<number | undefined>(undefined);

  useEffect(
    () => () => {
      window.clearTimeout(largeTimer.current);
      window.clearTimeout(mediumTimer.current);
    },
    [],
  );

  const toggleLarge = () => {
    setLoadingLargeGroup(true);
    window.clearTimeout(largeTimer.current);
    largeTimer.current = window.setTimeout(() => setLoadingLargeGroup(false), 3000);
  };
  const toggleMedium = () => {
    setLoadingMediumGroup(true);
    window.clearTimeout(mediumTimer.current);
    mediumTimer.current = window.setTimeout(() => setLoadingMediumGroup(false), 3000);
  };

  const spinnerButton = (
    status: string,
    size: string,
    spinnerSize: string,
    loading: boolean,
    onClick: () => void,
  ) => (
    <NbButton
      status={status}
      className={buttonClass({ size, status })}
      onClick={onClick}
      style={{ position: 'relative', overflow: 'hidden' }}
    >
      <span style={{ visibility: loading ? 'hidden' : 'visible' }}>Download</span>
      {loading && <Spinner size={spinnerSize} status={status} style={{ backgroundColor: 'inherit' }} />}
    </NbButton>
  );

  return (
    <ngx-spinner-in-buttons className="ngx-scope-ngx-spinner-in-buttons">
      <NbCard>
        <NbCardHeader>Button With Spinner</NbCardHeader>
        <NbCardBody>
          <div className="row">
            <div className="col-md-12 col-lg-12 col-xxxl-12">
              {spinnerButton('success', 'large', 'large', loadingLargeGroup, toggleLarge)}
              {spinnerButton('primary', 'large', 'large', loadingLargeGroup, toggleLarge)}
              {spinnerButton('warning', 'large', 'large', loadingLargeGroup, toggleLarge)}
            </div>
            <div className="col-md-12 col-lg-12 col-xxxl-12 size-medium-group">
              {spinnerButton('danger', 'medium', 'medium', loadingMediumGroup, toggleMedium)}
              {spinnerButton('info', 'medium', 'small', loadingMediumGroup, toggleMedium)}
              {spinnerButton('primary', 'medium', 'tiny', loadingMediumGroup, toggleMedium)}
            </div>
          </div>
        </NbCardBody>
      </NbCard>
    </ngx-spinner-in-buttons>
  );
}

function SpinnerInTabs() {
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState(0);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const toggleLoading = (index: number) => {
    setActiveTab(index);
    setLoading(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setLoading(false), 1000);
  };

  const tabs = [
    {
      title: 'Tab 1',
      status: 'success',
      text: 'A nebula is an interstellar cloud of dust, hydrogen, helium and other ionized gases. Originally, nebula was a name for any diffuse astronomical object.',
    },
    {
      title: 'Tab 2',
      status: 'info',
      text: "Nebular's primary goal is to assemble together and connect the most awesome features and libraries creating an efficient ecosystem to speed up and simplify the development.",
    },
  ];

  return (
    <ngx-spinner-in-tabs className="ngx-scope-ngx-spinner-in-tabs">
      <NbCard>
        <NbCardBody>
          <NbTabs className="full-width">
            <ul className="tabset">
              {tabs.map((tab, index) => (
                <li
                  key={tab.title}
                  className={`tab${index === activeTab ? ' active' : ''}`}
                  tabIndex={0}
                  onClick={() => toggleLoading(index)}
                >
                  <a href="" className="tab-link" onClick={(e) => e.preventDefault()} tabIndex={-1}>
                    <span className="tab-text">{tab.title}</span>
                  </a>
                </li>
              ))}
            </ul>
            {tabs.map((tab, index) => (
              <nb-tab
                key={tab.title}
                className={`ngx-scope-nb-tab${index === activeTab ? ' content-active' : ''}`}
                style={{ position: 'relative', display: index === activeTab ? 'block' : 'none' }}
              >
                <p>{tab.text}</p>
                {index === activeTab && loading && <Spinner size="giant" status={tab.status} style={{ backgroundColor: 'rgba(255,255,255,0.6)' }} />}
              </nb-tab>
            ))}
          </NbTabs>
        </NbCardBody>
      </NbCard>
    </ngx-spinner-in-tabs>
  );
}

export function ExtraSpinnerPage() {
  return (
    <ngx-spinner className="ngx-scope-ngx-spinner">
      <div className="row">
        <div className="col-md-12 col-lg-12 col-xxxl-6">
          <SpinnerSizes />
        </div>
        <div className="col-md-12 col-lg-12 col-xxxl-6">
          <SpinnerColor />
        </div>
        <div className="col-md-12 col-lg-12 col-xxxl-6">
          <SpinnerInButtons />
        </div>
        <div className="col-md-12 col-lg-12 col-xxxl-6">
          <SpinnerInTabs />
        </div>
      </div>
    </ngx-spinner>
  );
}

/* -------------------------------------------------------------------------- */
/* Calendar                                                                   */
/* -------------------------------------------------------------------------- */

interface CalendarProps {
  value: Date;
  onChange: (date: Date) => void;
  showWeekNumber?: boolean;
  customDayCell?: boolean;
  range?: boolean;
  rangeValue?: { start: Date; end: Date };
  onRangeChange?: (range: { start: Date; end: Date }) => void;
  initialViewDate?: Date;
}

type CalendarCell = { date: Date; inMonth: boolean };

function buildMonthCells(viewDate: Date): CalendarCell[][] {
  const first = monthStart(viewDate);
  const last = monthEnd(viewDate);
  const start = addDays(first, -first.getDay());
  const endOffset = 6 - last.getDay();
  const end = addDays(last, endOffset);
  const cells: CalendarCell[] = [];
  for (let current = new Date(start); current <= end; current = addDays(current, 1)) {
    cells.push({
      date: new Date(current),
      inMonth: current.getMonth() === viewDate.getMonth() && current.getFullYear() === viewDate.getFullYear(),
    });
  }
  while (cells.length % 7 !== 0) {
    const date = addDays(cells[cells.length - 1].date, 1);
    cells.push({ date, inMonth: false });
  }
  const rows: CalendarCell[][] = [];
  for (let i = 0; i < cells.length; i += 7) rows.push(cells.slice(i, i + 7));
  return rows;
}

function CalendarComponent({
  value,
  onChange,
  showWeekNumber = false,
  customDayCell = false,
  range = false,
  rangeValue,
  onRangeChange,
  initialViewDate,
}: CalendarProps) {
  const [viewDate, setViewDate] = useState(() => monthStart(initialViewDate ?? value ?? new Date()));
  const rows = useMemo(() => buildMonthCells(viewDate), [viewDate]);
  const today = startOfDay(new Date());
  const monthLabel = viewDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

  const changeMonth = (delta: number) => {
    setViewDate((current) => new Date(current.getFullYear(), current.getMonth() + delta, 1));
  };

  const handleSelect = (date: Date) => {
    if (!range) {
      onChange(date);
      return;
    }
    const current = rangeValue ?? { start: value, end: value };
    const picked = startOfDay(date);
    const start = startOfDay(current.start);
    const end = startOfDay(current.end);
    if (!current.start || !current.end || !sameDay(start, end) || picked < start) {
      onRangeChange?.({ start: picked, end: picked });
    } else if (picked < start) {
      onRangeChange?.({ start: picked, end });
    } else {
      onRangeChange?.({ start: current.start, end: picked });
    }
  };

  const isInRange = (date: Date) => {
    if (!range || !rangeValue) return false;
    const d = startOfDay(date).getTime();
    const s = startOfDay(rangeValue.start).getTime();
    const e = startOfDay(rangeValue.end).getTime();
    return d >= s && d <= e;
  };

  const cellClass = (date: Date, inMonth: boolean) => {
    const classes = ['day-cell'];
    if (!inMonth) classes.push('bounding-month');
    if (sameDay(date, today)) classes.push('today');
    if (sameDay(date, value)) classes.push('selected');
    if (range && rangeValue) {
      const s = sameDay(date, rangeValue.start);
      const e = sameDay(date, rangeValue.end);
      if (isInRange(date)) classes.push('in-range');
      if (s) classes.push('start');
      if (e) classes.push('end');
      if (s || e) classes.push('selected');
    }
    return classes.join(' ');
  };

  const tag = range ? 'nb-calendar-range-day-cell' : customDayCell ? 'ngx-day-cell' : 'nb-calendar-day-cell';

  return (
    <nb-calendar className="ngx-scope-nb-calendar" showweeknumber={showWeekNumber ? '' : undefined}>
      <nb-base-calendar
        className={`ngx-scope-nb-base-calendar has-navigation${showWeekNumber ? ' has-week-number' : ''}`}
      >
        <nb-card className="ngx-scope-nb-card">
          <nb-card-header className="ngx-scope-nb-card-header calendar-navigation">
            <nb-calendar-view-mode>
              <button
                {...({ nbbutton: '' } as Record<string, unknown>)}
                ghost=""
                status="basic"
                className={buttonClass({ ghost: true, status: 'basic', extra: 'icon-end' })}
                type="button"
              >
                {' '}
                {monthLabel}{' '}
                <NbIcon icon="chevron-down-outline" pack="nebular-essentials" />
              </button>
            </nb-calendar-view-mode>
            <nb-calendar-pageable-navigation className="ngx-scope-nb-calendar-pageable-navigation">
              <button
                {...({ nbbutton: '' } as Record<string, unknown>)}
                ghost=""
                status="basic"
                className={`prev-month ${buttonClass({ ghost: true, status: 'basic', extra: 'icon-start icon-end' })}`}
                onClick={() => changeMonth(-1)}
                type="button"
              >
                <NbIcon icon="chevron-left-outline" pack="nebular-essentials" />
              </button>
              <button
                {...({ nbbutton: '' } as Record<string, unknown>)}
                ghost=""
                status="basic"
                className={`next-month ${buttonClass({ ghost: true, status: 'basic', extra: 'icon-start icon-end' })}`}
                onClick={() => changeMonth(1)}
                type="button"
              >
                <NbIcon icon="chevron-right-outline" pack="nebular-essentials" />
              </button>
            </nb-calendar-pageable-navigation>
          </nb-card-header>
          <nb-card-body className="ngx-scope-nb-card-body">
            <nb-calendar-day-picker className="ngx-scope-nb-calendar-day-picker">
              {showWeekNumber && (
                <nb-calendar-week-numbers className="ngx-scope-nb-calendar-week-numbers">
                  <div className="sign-container">
                    <div className="sign">#</div>
                  </div>
                  {rows.map((row) => (
                    <div key={`week-${row[0].date.toISOString()}`} className="week-number">
                      {getIsoWeek(row[0].date)}
                    </div>
                  ))}
                </nb-calendar-week-numbers>
              )}
              <div className="days-container">
                <nb-calendar-days-names className="ngx-scope-nb-calendar-days-names">
                  {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((day, index) => (
                    <div key={day} className={`day${index === 0 || index === 6 ? ' holiday' : ''}`}>
                      {day}
                    </div>
                  ))}
                </nb-calendar-days-names>
                <nb-calendar-picker>
                  {rows.map((row) => (
                    <nb-calendar-picker-row
                      key={row[0].date.toISOString()}
                      className="ngx-scope-nb-calendar-picker-row"
                    >
                      {row.map((cell) => {
                        const CellTag: any = tag;
                        const classes = `${tag === 'ngx-day-cell' ? 'ngx-scope-ngx-day-cell ' : ''}${
                          range ? 'range-cell ' : ''
                        }${cellClass(cell.date, cell.inMonth)}`;
                        return (
                          <CellTag
                            key={cell.date.toISOString()}
                            className={classes}
                            onClick={() => handleSelect(cell.date)}
                          >
                            {customDayCell ? (
                              <>
                                <div>{cell.date.getDate()}</div>
                                <span className="caption">{(cell.date.getDate() + 100) * cell.date.getDate()}$</span>
                              </>
                            ) : (
                              <div className="cell-content">{cell.date.getDate()}</div>
                            )}
                          </CellTag>
                        );
                      })}
                    </nb-calendar-picker-row>
                  ))}
                </nb-calendar-picker>
              </div>
            </nb-calendar-day-picker>
          </nb-card-body>
        </nb-card>
      </nb-base-calendar>
    </nb-calendar>
  );
}

export function ExtraCalendarPage() {
  const now = new Date();
  const [date, setDate] = useState(now);
  const [date2, setDate2] = useState(now);
  const [range, setRange] = useState(() => ({
    start: addDays(monthStart(now), 3),
    end: addDays(monthEnd(now), -3),
  }));

  return (
    <ngx-calendar className="ngx-scope-ngx-calendar">
      <div className="calendars">
        <div className="calendar-container">
          <span className="subtitle">Selected date: {formatDate(date)}</span>
          <CalendarComponent value={date} onChange={setDate} showWeekNumber />
        </div>
        <div className="calendar-container">
          <span className="subtitle">
            Selected range: {formatDate(range.start)} - {formatDate(range.end)}
          </span>
          <CalendarComponent
            value={range.start}
            onChange={() => undefined}
            range
            rangeValue={range}
            onRangeChange={setRange}
            initialViewDate={now}
          />
        </div>
        <div className="calendar-container">
          <span className="subtitle">Selected date: {formatDate(date2)}</span>
          <CalendarComponent value={date2} onChange={setDate2} customDayCell initialViewDate={now} />
        </div>
      </div>
    </ngx-calendar>
  );
}

/* -------------------------------------------------------------------------- */
/* Calendar kit                                                               */
/* -------------------------------------------------------------------------- */

function MiniMonth({ year, month, selected, onSelect }: { year: number; month: number; selected: Date; onSelect: (d: Date) => void }) {
  const viewDate = new Date(year, month, 1);
  const rows = useMemo(() => buildMonthCells(viewDate), [year, month]);
  const firstDay = viewDate.getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  return (
    <ngx-calendar-kit-month-cell className="ngx-scope-ngx-calendar-kit-month-cell">
      <h4>{viewDate.toLocaleDateString('en-US', { month: 'long' })}</h4>
      <nb-calendar-day-picker className="ngx-scope-nb-calendar-day-picker">
        <div className="days-container">
          <nb-calendar-days-names className="ngx-scope-nb-calendar-days-names">
            {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((day, index) => (
              <div key={day} className={`day${index === 0 || index === 6 ? ' holiday' : ''}`}>
                {day}
              </div>
            ))}
          </nb-calendar-days-names>
          <nb-calendar-picker>
            {rows.map((row) => (
              <nb-calendar-picker-row key={row[0].date.toISOString()} className="ngx-scope-nb-calendar-picker-row">
                {row.map((cell) => {
                  const inMonth = cell.date.getMonth() === month && cell.date.getFullYear() === year;
                  const classes = `day-cell${inMonth ? '' : ' bounding-month empty'}${sameDay(cell.date, selected) ? ' selected' : ''}`;
                  return (
                    <nb-calendar-day-cell
                      key={cell.date.toISOString()}
                      className={classes}
                      onClick={() => inMonth && onSelect(cell.date)}
                    >
                      <div className="cell-content">{cell.date.getDate()}</div>
                    </nb-calendar-day-cell>
                  );
                })}
              </nb-calendar-picker-row>
            ))}
          </nb-calendar-picker>
        </div>
      </nb-calendar-day-picker>
    </ngx-calendar-kit-month-cell>
  );
}

export function ExtraCalendarKitPage() {
  const [month, setMonth] = useState(() => new Date());
  const [selected, setSelected] = useState(() => new Date());
  const months = Array.from({ length: 12 }, (_, m) => m);
  const rows = [months.slice(0, 4), months.slice(4, 8), months.slice(8, 12)];
  return (
    <ngx-calendar-kit className="ngx-scope-ngx-calendar-kit">
      <NbCard>
        <NbCardHeader>
          <p>
            <code>NbCalendarKitModule</code> is a module that contains multiple useful components for building custom
            calendars. So if you think our calendars is not enough powerful for you just use calendar-kit and build your
            own calendar!
          </p>
        </NbCardHeader>
        <NbCardBody>
          <nb-calendar-month-picker>
            <nb-calendar-picker>
              {rows.map((row, rowIndex) => (
                <nb-calendar-picker-row key={rowIndex} className="ngx-scope-nb-calendar-picker-row">
                  {row.map((monthIndex) => (
                    <MiniMonth
                      key={monthIndex}
                      year={month.getFullYear()}
                      month={monthIndex}
                      selected={selected}
                      onSelect={(d) => {
                        setSelected(d);
                        setMonth(new Date(d.getFullYear(), d.getMonth(), 1));
                      }}
                    />
                  ))}
                </nb-calendar-picker-row>
              ))}
            </nb-calendar-picker>
          </nb-calendar-month-picker>
        </NbCardBody>
      </NbCard>
    </ngx-calendar-kit>
  );
}

/* -------------------------------------------------------------------------- */
/* Chat                                                                       */
/* -------------------------------------------------------------------------- */

interface ChatFile {
  url: string;
  type?: string;
  icon?: string | false;
}

interface ChatMessageData {
  text: string;
  reply?: boolean;
  date: Date;
  type?: string;
  files?: ChatFile[];
  quote?: string;
  latitude?: number;
  longitude?: number;
  user: { name: string; avatar: string };
}

const botAvatar = 'https://i.ytimg.com/vi/Erqi5ckVoEo/hqdefault.jpg';
const gifsLinks = [
  'https://media.tenor.com/images/ac287fd06319e47b1533737662d5bfe8/tenor.gif',
  'https://i.gifer.com/no.gif',
  'https://techcrunch.com/wp-content/uploads/2015/08/safe_image.gif',
  'http://www.reactiongifs.com/r/wnd1.gif',
];
const imageLinks = [
  'https://picsum.photos/320/240/?image=357',
  'https://picsum.photos/320/240/?image=556',
  'https://picsum.photos/320/240/?image=339',
  'https://picsum.photos/320/240/?image=387',
  'https://picsum.photos/320/240/?image=30',
  'https://picsum.photos/320/240/?image=271',
];

const botReplies = [
  {
    regExp: /hey|hi/i,
    answerArray: ['Hello!', 'Yes?', 'Yes, milord?', 'What can I do for you?'],
    type: 'text',
    reply: { text: '', reply: false, date: new Date(), user: { name: 'Bot', avatar: botAvatar } },
  },
  {
    regExp: /help/i,
    answerArray: [
      'No problem! Try sending a message containing word "hey", "image", "gif", "file", "map", "quote", "file group" to see different message components',
    ],
    type: 'text',
    reply: { text: '', reply: false, date: new Date(), user: { name: 'Bot', avatar: botAvatar } },
  },
  {
    regExp: /image|IMAGE|pic|Picture/i,
    answerArray: ['Hey look at this!', 'Ready to work', 'Yes, master.'],
    type: 'pic',
    reply: {
      text: '',
      reply: false,
      date: new Date(),
      type: 'file',
      files: [{ url: '', type: 'image/jpeg' }],
      user: { name: 'Bot', avatar: botAvatar },
    },
  },
  {
    regExp: /gif|GIF/i,
    answerArray: ['No problem', 'Well done', 'You got it man'],
    type: 'gif',
    reply: {
      text: '',
      reply: false,
      date: new Date(),
      type: 'file',
      files: [{ url: '', type: 'image/gif' }],
      user: { name: 'Bot', avatar: botAvatar },
    },
  },
  {
    regExp: /file group|FILE/i,
    answerArray: ['Take it!', 'Job Done.', 'As you wish'],
    type: 'group',
    reply: {
      text: '',
      reply: false,
      date: new Date(),
      type: 'file',
      files: [{ url: 'http://google.com', icon: 'nb-compose' }, { url: '', type: 'image/gif' }, { url: '', type: 'image/jpeg' }],
      icon: 'nb-compose',
      user: { name: 'Bot', avatar: botAvatar },
    },
  },
  {
    regExp: /file|FILE/i,
    answerArray: ['Take it!', 'Job Done.', 'As you wish'],
    type: 'file',
    reply: {
      text: '',
      reply: false,
      date: new Date(),
      type: 'file',
      files: [{ url: 'http://google.com', icon: 'nb-compose' }],
      icon: 'nb-compose',
      user: { name: 'Bot', avatar: botAvatar },
    },
  },
  {
    regExp: /map|MAP/i,
    answerArray: ['Done.', 'My sight is yours.', 'I shall be your eyes.'],
    type: 'map',
    reply: {
      text: '',
      reply: false,
      date: new Date(),
      type: 'map',
      latitude: 53.914321,
      longitude: 27.5998355,
      user: { name: 'Bot', avatar: botAvatar },
    },
  },
  {
    regExp: /quote|QUOTE/i,
    answerArray: ['Quoted!', 'Say no more.', 'I gladly obey.'],
    type: 'quote',
    reply: {
      text: '',
      reply: false,
      date: new Date(),
      type: 'quote',
      quote: '',
      user: { name: 'Bot', avatar: botAvatar },
    },
  },
  {
    regExp: /.*/,
    answerArray: ['Hello there! Try typing "help"'],
    type: 'text',
    reply: { text: '', reply: false, date: new Date(), user: { name: 'Bot', avatar: botAvatar } },
  },
];

function initialMessages(): ChatMessageData[] {
  const base = new Date();
  const user = { name: 'John Doe', avatar: 'https://i.gifer.com/no.gif' };
  const userNoAvatar = { name: 'John Doe', avatar: '' };
  return [
    {
      text: 'Hello, how are you? This should be a very long message so that we can test how it fit into the screen.',
      reply: false,
      date: new Date(base),
      user,
    },
    {
      text: 'Hello, how are you? This should be a very long message so that we can test how it fit into the screen.',
      reply: true,
      date: new Date(base),
      user,
    },
    { text: 'Hello, how are you?', reply: false, date: new Date(base), user: userNoAvatar },
    {
      text: 'Hey looks at that pic I just found!',
      reply: false,
      date: new Date(base),
      type: 'file',
      files: [{ url: 'https://i.gifer.com/no.gif', type: 'image/jpeg', icon: false }],
      user: userNoAvatar,
    },
    {
      text: 'What do you mean by that?',
      reply: false,
      date: new Date(base),
      type: 'quote',
      quote: 'Hello, how are you? This should be a very long message so that we can test how it fit into the screen.',
      user: userNoAvatar,
    },
    {
      text: 'Attached is an archive I mentioned',
      reply: true,
      date: new Date(base),
      type: 'file',
      files: [{ url: 'https://i.gifer.com/no.gif', icon: 'file-text-outline' }],
      user: userNoAvatar,
    },
    {
      text: 'Meet me there',
      reply: false,
      date: new Date(base),
      type: 'map',
      latitude: 40.714728,
      longitude: -73.998672,
      user: userNoAvatar,
    },
  ];
}

function cloneBotReply(template: any, answer: string, message: string): ChatMessageData {
  const reply = JSON.parse(
    JSON.stringify({
      ...template,
      date: new Date(),
      text: answer,
    }),
    (key, value) => (key === 'date' ? new Date() : value),
  );
  reply.date = new Date();
  if (reply.type === 'quote') reply.quote = message;
  if (template.type === 'gif' && reply.files?.[0]) {
    reply.files[0].url = gifsLinks[Math.floor(Math.random() * gifsLinks.length)];
  }
  if (template.type === 'pic' && reply.files?.[0]) {
    reply.files[0].url = imageLinks[Math.floor(Math.random() * imageLinks.length)];
  }
  if (template.type === 'group' && reply.files) {
    if (reply.files[1]) reply.files[1].url = gifsLinks[Math.floor(Math.random() * gifsLinks.length)];
    if (reply.files[2]) reply.files[2].url = imageLinks[Math.floor(Math.random() * imageLinks.length)];
  }
  return reply;
}

function getBotReply(message: string): ChatMessageData | null {
  const found = botReplies.find((reply) => message.search(reply.regExp) !== -1);
  if (!found) return null;
  const answer = found.answerArray[Math.floor(Math.random() * found.answerArray.length)];
  return cloneBotReply(found.reply, answer, message);
}

function mapEmbedUrl(latitude: number, longitude: number): string {
  const delta = 0.02;
  return `https://www.openstreetmap.org/export/embed.html?bbox=${longitude - delta}%2C${latitude - delta}%2C${
    longitude + delta
  }%2C${latitude + delta}&layer=mapnik&marker=${latitude}%2C${longitude}`;
}

function ChatMessageTextBlock({ message }: { message: ChatMessageData }) {
  const showSender = message.user?.name;
  const time = message.type === 'map' ? formatTime(message.date) : formatDate(message.date);
  return (
    <nb-chat-message-text>
      {showSender && (
        <p className="sender">
          {showSender} <time>{time}</time>
        </p>
      )}
      {message.text && <p className="text">{message.text}</p>}
    </nb-chat-message-text>
  );
}

function ChatMessage({ message }: { message: ChatMessageData }) {
  const initials = (message.user?.name ?? '')
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('');
  const type = message.type ?? 'text';
  const files = message.files ?? [];

  const renderFiles = () =>
    files.map((file, index) => (
      <a key={`${file.url}-${index}`} target="_blank" rel="noreferrer" href={file.url}>
        {file.icon ? (
          <nb-icon className="ngx-scope-nb-icon">
            <NbIcon icon={file.icon} />
          </nb-icon>
        ) : (
          <div style={{ backgroundImage: `url(${file.url})` }} />
        )}
      </a>
    ));

  return (
    <nb-chat-message className={message.reply ? 'reply' : 'not-reply'}>
      {!message.reply && message.user?.avatar && (
        <nb-chat-avatar
          className="avatar"
          style={{ backgroundImage: `url(${message.user.avatar})` }}
        />
      )}
      {!message.reply && !message.user?.avatar && <nb-chat-avatar className="avatar">{initials}</nb-chat-avatar>}
      <div className="message">
        {type === 'quote' ? (
          <nb-chat-message-quote>
            <p className="sender">
              {message.user?.name} <time>{formatDate(message.date)}</time>
            </p>
            <p className="quote"> {message.quote} </p>
            {message.text && (
              <nb-chat-message-text>
                <p className="text">{message.text}</p>
              </nb-chat-message-text>
            )}
          </nb-chat-message-quote>
        ) : type === 'map' ? (
          <nb-chat-message-map>
            <nb-chat-message-file>
              <ChatMessageTextBlock message={message} />
              <iframe
                title="Chat map"
                src={mapEmbedUrl(message.latitude ?? 0, message.longitude ?? 0)}
                style={{ width: '100%', height: '200px', border: 0, display: 'block' }}
                loading="lazy"
              />
            </nb-chat-message-file>
          </nb-chat-message-map>
        ) : type === 'file' ? (
          <nb-chat-message-file>
            <ChatMessageTextBlock message={message} />
            {renderFiles()}
          </nb-chat-message-file>
        ) : (
          <ChatMessageTextBlock message={message} />
        )}
      </div>
    </nb-chat-message>
  );
}

function ChatForm({ onSend }: { onSend: (event: { message: string; files?: any[] }) => void }) {
  const [value, setValue] = useState('');
  const files = useRef<any[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const send = () => {
    const message = value.trim();
    if (!message) return;
    onSend({ message, files: files.current.length ? files.current : undefined });
    setValue('');
    files.current = [];
  };
  return (
    <nb-chat-form>
      <div className="message-row">
        <input
          {...({ nbinput: '', fullwidth: '' } as Record<string, unknown>)}
          type="text"
          className="with-button input-full-width size-medium status-basic shape-rectangle nb-transition"
          placeholder="Type a message"
          value={value}
          ref={inputRef}
          onChange={(event) => setValue(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter') {
              event.preventDefault();
              send();
            }
          }}
        />
        <button
          {...({ nbbutton: '' } as Record<string, unknown>)}
          className={`send-button with-icon ${buttonClass({
            status: 'primary',
            extra: 'icon-start icon-end',
          })}`}
          type="button"
          onClick={send}
        >
          <NbIcon icon="paper-plane-outline" pack="nebular-essentials" />
        </button>
      </div>
    </nb-chat-form>
  );
}

export function ExtraChatPage() {
  const [messages, setMessages] = useState<ChatMessageData[]>(() => initialMessages());
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach((timer) => window.clearTimeout(timer)), []);

  const sendMessage = (event: { message: string; files?: any[] }) => {
    const mappedFiles = (event.files ?? []).map((file) => ({
      url: file.src ?? file.url,
      type: file.type,
      icon: 'nb-compose',
    }));
    const userMessage: ChatMessageData = {
      text: event.message,
      date: new Date(),
      reply: true,
      type: mappedFiles.length ? 'file' : 'text',
      files: mappedFiles,
      user: { name: 'Jonh Doe', avatar: 'https://i.gifer.com/no.gif' },
    };
    setMessages((current) => [...current, userMessage]);
    const botReply = getBotReply(event.message);
    if (botReply) {
      const timer = window.setTimeout(() => {
        setMessages((current) => [...current, botReply]);
      }, 500);
      timers.current.push(timer);
    }
  };

  return (
    <ngx-chat className="ngx-scope-ngx-chat">
      <NbCard>
        <NbCardHeader>
          <p className="chart-description">
            Here's a complete example build in a bot-like app. Type <code>help</code> to be able to receive different
            message types. Enjoy the conversation and the beautiful UI.
          </p>
        </NbCardHeader>
        <NbCardBody>
          <div className="row">
            <div className="chat-container col-md-12 col-lg-6 col-xxxl-6">
              <nb-chat className="ngx-scope-nb-chat size-large status-primary" title="Nebular Conversational UI">
                <div className="header"> Nebular Conversational UI </div>
                <div className="scrollable">
                  <div className="messages">
                    {messages.map((message, index) => (
                      <ChatMessage key={index} message={message} />
                    ))}
                  </div>
                </div>
                <ChatForm onSend={sendMessage} />
              </nb-chat>
            </div>
            <div className="chat-container col-md-12 col-lg-6 col-xxxl-6">
              <div className="chart-features">
                <p>Main features:</p>
                <ul>
                  <li>different message types support (text, image, file, file group, map, etc)</li>
                  <li>drag &amp; drop for images and files with preview</li>
                  <li>different UI styles</li>
                  <li>custom action buttons (coming soon)</li>
                </ul>
              </div>
            </div>
          </div>
        </NbCardBody>
      </NbCard>
    </ngx-chat>
  );
}

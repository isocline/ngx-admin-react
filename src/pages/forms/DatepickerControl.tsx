import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';
import {
  NbCalendar,
  NbCalendarRange,
  NbCard,
  NbCardBody,
  NbCardHeader,
  NbIcon,
} from '../../lib/nb';
import { inputAttrs, inputClass, NbBtn } from './formHelpers';

type ViewMode = 'date' | 'year' | 'month';

export interface DateRangeValue {
  start: Date | null;
  end: Date | null;
}

const MONTHS_SHORT = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];
const MONTHS_WIDE = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];
const DAY_NAMES = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

function today() {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

function addDays(date: Date, amount: number) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + amount);
}

function addMonths(date: Date, amount: number) {
  const targetFirst = new Date(date.getFullYear(), date.getMonth() + amount, 1);
  const lastDay = new Date(
    targetFirst.getFullYear(),
    targetFirst.getMonth() + 1,
    0,
  ).getDate();
  return new Date(
    targetFirst.getFullYear(),
    targetFirst.getMonth(),
    Math.min(date.getDate(), lastDay),
  );
}

function addYears(date: Date, amount: number) {
  return new Date(date.getFullYear() + amount, date.getMonth(), date.getDate());
}

function compareDates(a: Date, b: Date) {
  return a.getTime() - b.getTime();
}

function sameDay(a: Date | null | undefined, b: Date | null | undefined) {
  if (!a || !b) return false;
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function sameMonth(a: Date | null | undefined, b: Date | null | undefined) {
  if (!a || !b) return false;
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth();
}

function sameYear(a: Date | null | undefined, b: Date | null | undefined) {
  if (!a || !b) return false;
  return a.getFullYear() === b.getFullYear();
}

function monthStart(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

function monthEnd(date: Date) {
  return new Date(date.getFullYear(), date.getMonth() + 1, 0);
}

function yearStart(date: Date) {
  return new Date(date.getFullYear(), 0, 1);
}

function yearEnd(date: Date) {
  return new Date(date.getFullYear(), 11, 31);
}

function formatDate(date: Date) {
  return `${MONTHS_SHORT[date.getMonth()]} ${date.getDate()}, ${date.getFullYear()}`;
}

function createDaysGrid(visibleDate: Date): Date[][] {
  const firstOfMonth = new Date(
    visibleDate.getFullYear(),
    visibleDate.getMonth(),
    1,
  );
  const offset = firstOfMonth.getDay();
  const daysInMonth = new Date(
    visibleDate.getFullYear(),
    visibleDate.getMonth() + 1,
    0,
  ).getDate();
  const totalCells = Math.ceil((offset + daysInMonth) / 7) * 7;
  const startDate = addDays(firstOfMonth, -offset);
  const weeks: Date[][] = [];
  for (let i = 0; i < totalCells; i += 7) {
    const week: Date[] = [];
    for (let j = 0; j < 7; j++) {
      week.push(addDays(startDate, i + j));
    }
    weeks.push(week);
  }
  return weeks;
}

function getViewYears(visibleDate: Date): Date[][] {
  const year = visibleDate.getFullYear();
  const startYear = year >= 0 ? year - (year % 12) : year - ((year % 12) + 12);
  const rows: Date[][] = [];
  for (let row = 0; row < 3; row++) {
    const cells: Date[] = [];
    for (let col = 0; col < 4; col++) {
      cells.push(
        new Date(
          startYear + row * 4 + col,
          visibleDate.getMonth(),
          visibleDate.getDate(),
        ),
      );
    }
    rows.push(cells);
  }
  return rows;
}

function getViewMonths(visibleDate: Date): Date[][] {
  const year = visibleDate.getFullYear();
  const day = visibleDate.getDate();
  const rows: Date[][] = [];
  for (let row = 0; row < 3; row++) {
    const cells: Date[] = [];
    for (let col = 0; col < 4; col++) {
      const month = row * 4 + col;
      cells.push(new Date(year, month, day));
    }
    rows.push(cells);
  }
  return rows;
}

interface CalendarPanelProps {
  rangeMode?: boolean;
  selectedDate: Date | null;
  rangeValue: DateRangeValue;
  visibleDate: Date;
  viewMode: ViewMode;
  min?: Date;
  max?: Date;
  onNavigate: (direction: -1 | 1) => void;
  onToggleViewMode: () => void;
  onVisibleDateChange: (date: Date) => void;
  onViewModeChange: (mode: ViewMode) => void;
  onSelectDate: (date: Date) => void;
}

function CalendarPanel({
  rangeMode = false,
  selectedDate,
  rangeValue,
  visibleDate,
  viewMode,
  min,
  max,
  onNavigate,
  onToggleViewMode,
  onVisibleDateChange,
  onViewModeChange,
  onSelectDate,
}: CalendarPanelProps) {
  const viewText = (() => {
    if (viewMode === 'date') {
      return `${MONTHS_WIDE[visibleDate.getMonth()]} ${visibleDate.getFullYear()}`;
    }
    if (viewMode === 'month') {
      return `${visibleDate.getFullYear()}`;
    }
    const years = getViewYears(visibleDate);
    return `${years[0][0].getFullYear()} - ${years[2][3].getFullYear()}`;
  })();
  const viewIcon = viewMode === 'date' ? 'chevron-down-outline' : 'chevron-up-outline';

  const isDayDisabled = (date: Date) =>
    (!!min && compareDates(date, min) < 0) ||
    (!!max && compareDates(date, max) > 0);

  const isMonthDisabled = (date: Date) =>
    (!!min && compareDates(monthEnd(date), min) < 0) ||
    (!!max && compareDates(monthStart(date), max) > 0);

  const isYearDisabled = (date: Date) =>
    (!!min && compareDates(yearEnd(date), min) < 0) ||
    (!!max && compareDates(yearStart(date), max) > 0);

  const rangeHasBoth = !!(rangeValue.start && rangeValue.end);
  const selectedForYearMonth = rangeMode
    ? rangeValue.start && rangeValue.end
      ? rangeValue.start
      : rangeValue.start
    : selectedDate;

  const renderDayCell = (date: Date) => {
    const bounding = !sameMonth(date, visibleDate);
    const isToday = sameDay(date, today());
    const disabled = isDayDisabled(date);
    if (rangeMode) {
      const start = rangeHasBoth && sameDay(date, rangeValue.start);
      const end = rangeHasBoth && sameDay(date, rangeValue.end);
      const inRange =
        rangeHasBoth &&
        compareDates(date, rangeValue.start as Date) >= 0 &&
        compareDates(date, rangeValue.end as Date) <= 0;
      const selected = inRange || sameDay(date, rangeValue.start);
      const cls = [
        inRange ? 'in-range' : '',
        start ? 'start' : '',
        end ? 'end' : '',
        'range-cell',
        'day-cell',
        isToday ? 'today' : '',
        bounding ? 'bounding-month' : '',
        selected ? 'selected' : '',
        disabled ? 'disabled' : '',
      ]
        .filter(Boolean)
        .join(' ');
      return (
        <nb-calendar-range-day-cell
          key={date.getTime()}
          className={cls}
          onClick={() => {
            if (!disabled) onSelectDate(date);
          }}
        >
          <div className="cell-content">{date.getDate()}</div>
        </nb-calendar-range-day-cell>
      );
    }
    const selected = sameDay(date, selectedDate);
    const cls = [
      bounding ? 'bounding-month' : '',
      isToday ? 'today' : '',
      selected ? 'selected' : '',
      disabled ? 'disabled' : '',
      'day-cell',
    ]
      .filter(Boolean)
      .join(' ');
    return (
      <nb-calendar-day-cell
        key={date.getTime()}
        className={cls}
        onClick={() => {
          if (!disabled) onSelectDate(date);
        }}
      >
        <div className="cell-content">{date.getDate()}</div>
      </nb-calendar-day-cell>
    );
  };

  let pickerContent: ReactNode;
  if (viewMode === 'date') {
    const weeks = createDaysGrid(visibleDate);
    pickerContent = (
      <nb-calendar-day-picker className="ngx-scope-nb-calendar-day-picker">
        <div className="days-container">
          <nb-calendar-days-names className="ngx-scope-nb-calendar-days-names">
            {DAY_NAMES.map((day, index) => (
              <div
                key={day}
                className={`day${index % 6 === 0 ? ' holiday' : ''}`}
              >
                {day}
              </div>
            ))}
          </nb-calendar-days-names>
          <nb-calendar-picker>
            {weeks.map((week, weekIndex) => (
              <nb-calendar-picker-row
                key={weekIndex}
                className="ngx-scope-nb-calendar-picker-row"
              >
                {week.map((date) => renderDayCell(date))}
              </nb-calendar-picker-row>
            ))}
          </nb-calendar-picker>
        </div>
      </nb-calendar-day-picker>
    );
  } else if (viewMode === 'year') {
    const rows = getViewYears(visibleDate);
    pickerContent = (
      <nb-calendar-year-picker>
        <nb-calendar-picker>
          {rows.map((row, rowIndex) => (
            <nb-calendar-picker-row
              key={rowIndex}
              className="ngx-scope-nb-calendar-picker-row"
            >
              {row.map((date) => {
                const disabled = isYearDisabled(date);
                const selected = sameYear(date, selectedForYearMonth);
                const isToday = sameYear(date, today());
                const cls = [
                  selected ? 'selected' : '',
                  isToday ? 'today' : '',
                  disabled ? 'disabled' : '',
                  'year-cell',
                ]
                  .filter(Boolean)
                  .join(' ');
                return (
                  <nb-calendar-year-cell
                    key={date.getFullYear()}
                    className={cls}
                    onClick={() => {
                      if (disabled) return;
                      onVisibleDateChange(date);
                      onViewModeChange('month');
                    }}
                  >
                    <div className="cell-content">{date.getFullYear()}</div>
                  </nb-calendar-year-cell>
                );
              })}
            </nb-calendar-picker-row>
          ))}
        </nb-calendar-picker>
      </nb-calendar-year-picker>
    );
  } else {
    const rows = getViewMonths(visibleDate);
    pickerContent = (
      <nb-calendar-month-picker>
        <nb-calendar-picker>
          {rows.map((row, rowIndex) => (
            <nb-calendar-picker-row
              key={rowIndex}
              className="ngx-scope-nb-calendar-picker-row"
            >
              {row.map((date) => {
                const disabled = isMonthDisabled(date);
                const selected = sameMonth(date, selectedForYearMonth);
                const isToday = sameMonth(date, today());
                const cls = [
                  selected ? 'selected' : '',
                  isToday ? 'today' : '',
                  disabled ? 'disabled' : '',
                  'month-cell',
                ]
                  .filter(Boolean)
                  .join(' ');
                return (
                  <nb-calendar-month-cell
                    key={date.getMonth()}
                    className={cls}
                    onClick={() => {
                      if (disabled) return;
                      onVisibleDateChange(date);
                      onViewModeChange('date');
                    }}
                  >
                    <div className="cell-content">
                      {MONTHS_SHORT[date.getMonth()]}
                    </div>
                  </nb-calendar-month-cell>
                );
              })}
            </nb-calendar-picker-row>
          ))}
        </nb-calendar-picker>
      </nb-calendar-month-picker>
    );
  }

  return (
    <nb-base-calendar className="has-navigation">
      <NbCard>
        <NbCardHeader className="calendar-navigation">
          <nb-calendar-view-mode>
            <NbBtn
              appearance="ghost"
              status="basic"
              className="icon-end"
              onClick={onToggleViewMode}
            >
              {viewText} <NbIcon icon={viewIcon} pack="nebular-essentials" />
            </NbBtn>
          </nb-calendar-view-mode>
          <nb-calendar-pageable-navigation className="ngx-scope-nb-calendar-pageable-navigation">
            <NbBtn
              appearance="ghost"
              status="basic"
              className="prev-month icon-start icon-end"
              onClick={() => onNavigate(-1)}
            >
              <NbIcon icon="chevron-left-outline" pack="nebular-essentials" />
            </NbBtn>
            <NbBtn
              appearance="ghost"
              status="basic"
              className="next-month icon-start icon-end"
              onClick={() => onNavigate(1)}
            >
              <NbIcon icon="chevron-right-outline" pack="nebular-essentials" />
            </NbBtn>
          </nb-calendar-pageable-navigation>
        </NbCardHeader>
        <NbCardBody>{pickerContent}</NbCardBody>
      </NbCard>
    </nb-base-calendar>
  );
}

export function DatepickerInput({
  placeholder,
  range = false,
  min,
  max,
}: {
  placeholder: string;
  range?: boolean;
  min?: Date;
  max?: Date;
}) {
  const [inputValue, setInputValue] = useState('');
  const [open, setOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [rangeValue, setRangeValue] = useState<DateRangeValue>({
    start: null,
    end: null,
  });
  const [visibleDate, setVisibleDate] = useState<Date>(() => today());
  const [viewMode, setViewMode] = useState<ViewMode>('date');
  const [position, setPosition] = useState({ top: 0, left: 0 });
  const inputRef = useRef<HTMLInputElement>(null);
  const paneRef = useRef<HTMLDivElement>(null);

  const updatePosition = useCallback(() => {
    const rect = inputRef.current?.getBoundingClientRect();
    if (!rect) return;
    const left = Math.min(
      Math.max(8, rect.left),
      Math.max(8, window.innerWidth - 360),
    );
    setPosition({ top: rect.bottom + 8, left });
  }, []);

  const openPicker = () => {
    if (open) return;
    setVisibleDate(selectedDate ?? rangeValue.start ?? today());
    setViewMode('date');
    updatePosition();
    setOpen(true);
  };

  useLayoutEffect(() => {
    if (open) updatePosition();
  }, [open, updatePosition]);

  useEffect(() => {
    if (!open) return;
    const onDocMouseDown = (event: MouseEvent) => {
      const target = event.target as Node;
      if (inputRef.current?.contains(target)) return;
      if (paneRef.current?.contains(target)) return;
      if ((target as Element).closest?.('nb-datepicker-container')) return;
      setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    const onReposition = () => updatePosition();
    document.addEventListener('mousedown', onDocMouseDown);
    document.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onReposition);
    window.addEventListener('scroll', onReposition, true);
    return () => {
      document.removeEventListener('mousedown', onDocMouseDown);
      document.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onReposition);
      window.removeEventListener('scroll', onReposition, true);
    };
  }, [open, updatePosition]);

  const selectDate = (date: Date) => {
    if (range) {
      const { start, end } = rangeValue;
      if (start && !end) {
        const next =
          compareDates(date, start) > 0
            ? { start, end: date }
            : { start: date, end: start };
        setRangeValue(next);
        setInputValue(
          `${formatDate(next.start as Date)} - ${formatDate(
            next.end as Date,
          )}`,
        );
        setOpen(false);
      } else {
        setRangeValue({ start: date, end: null });
        setInputValue(formatDate(date));
      }
    } else {
      setSelectedDate(date);
      setInputValue(formatDate(date));
      setOpen(false);
    }
  };

  const navigate = (direction: -1 | 1) => {
    if (viewMode === 'date') {
      setVisibleDate((prev) => addMonths(prev, direction));
    } else if (viewMode === 'month') {
      setVisibleDate((prev) => addYears(prev, direction));
    } else {
      setVisibleDate((prev) => addYears(prev, direction * 12));
    }
  };

  const toggleViewMode = () => {
    setViewMode((prev) => (prev === 'date' ? 'year' : 'date'));
  };

  const CalendarWrapper = range ? NbCalendarRange : NbCalendar;

  return (
    <>
      <input
        ref={inputRef}
        {...inputAttrs(false)}
        placeholder={placeholder}
        className={inputClass({ fullWidth: false })}
        value={inputValue}
        onChange={(event) => {
          const value = event.target.value;
          setInputValue(value);
          if (range) {
            const parts = value.split('-').map((part) => part.trim());
            if (parts.length === 2) {
              const start = new Date(parts[0]);
              const end = new Date(parts[1]);
              if (!isNaN(start.getTime()) && !isNaN(end.getTime())) {
                setRangeValue({ start, end });
              }
            }
          } else if (value) {
            const parsed = new Date(value);
            if (!isNaN(parsed.getTime())) setSelectedDate(parsed);
          } else {
            setSelectedDate(null);
          }
        }}
        onFocus={openPicker}
        onClick={openPicker}
      />
      {open &&
        createPortal(
          <div className="cdk-overlay-container">
            <div dir="ltr" className="cdk-overlay-connected-position-bounding-box">
              <div
                ref={paneRef}
                className="cdk-overlay-pane"
                style={{ top: position.top, left: position.left }}
              >
                <nb-datepicker-container className="nb-overlay-bottom">
                  <nb-overlay-container>
                    <CalendarWrapper>
                      <CalendarPanel
                        rangeMode={range}
                        selectedDate={selectedDate}
                        rangeValue={rangeValue}
                        visibleDate={visibleDate}
                        viewMode={viewMode}
                        min={min}
                        max={max}
                        onNavigate={navigate}
                        onToggleViewMode={toggleViewMode}
                        onVisibleDateChange={setVisibleDate}
                        onViewModeChange={setViewMode}
                        onSelectDate={selectDate}
                      />
                    </CalendarWrapper>
                  </nb-overlay-container>
                </nb-datepicker-container>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}

export function demoMinMaxDates() {
  const base = today();
  return {
    min: addDays(base, -5),
    max: addDays(base, 5),
  };
}

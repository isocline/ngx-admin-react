export function capitalize(value: string): string {
  if (!value) return value;
  return value.charAt(0).toUpperCase() + value.slice(1).toLowerCase();
}

export function plural(value: number, label: string, pluralLabel?: string): string {
  const labelToShow = value === 1 ? label : (pluralLabel ?? `${label}s`);
  return `${value} ${labelToShow}`;
}

export function round(value: number): number {
  return Math.round(value);
}

export function timing(value: number): string {
  const minutes = Math.floor(value / 60);
  const seconds = value % 60;
  return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
}

export function numberWithCommas(value: number): string {
  return new Intl.NumberFormat().format(value);
}

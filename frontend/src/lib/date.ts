// Ngày dạng ISO yyyy-MM-dd, hiển thị dd/MM/yyyy (BRS mục 8.1). Giờ Việt Nam (NFR-11).

export function todayISO(): string {
  const d = new Date();
  const vn = new Date(d.getTime() + (d.getTimezoneOffset() + 420) * 60000);
  return toISO(vn);
}

export function toISO(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function addDays(iso: string, days: number): string {
  const [y, m, d] = iso.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + days));
  return dt.toISOString().slice(0, 10);
}

// Ngày làm việc kế tiếp (bỏ T7, CN và các ngày nghỉ lễ cấu hình) — dùng cho hạn trả (OQ-04, BR-66).
export function nextWorkday(iso: string, holidays?: string[]): string {
  const holidaySet =
    holidays && holidays.length > 0
      ? new Set(holidays.map((h) => h.slice(0, 10)))
      : null;
  let cur = iso;
  for (;;) {
    const [y, m, d] = cur.split('-').map(Number);
    const wd = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
    if (wd !== 0 && wd !== 6 && (!holidaySet || !holidaySet.has(cur))) return cur;
    cur = addDays(cur, 1);
  }
}

// Cộng thêm N ngày làm việc (bỏ T7, CN và ngày nghỉ) — tự hủy sau 2 ngày làm việc (BR-67).
export function addWorkingDays(
  iso: string,
  workingDays: number,
  holidays?: string[]
): string {
  const holidaySet =
    holidays && holidays.length > 0
      ? new Set(holidays.map((h) => h.slice(0, 10)))
      : null;
  let cur = iso.slice(0, 10);
  let counted = 0;
  while (counted < workingDays) {
    cur = addDays(cur, 1);
    const [y, m, d] = cur.split('-').map(Number);
    const wd = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
    if (wd !== 0 && wd !== 6 && (!holidaySet || !holidaySet.has(cur))) {
      counted++;
    }
  }
  return cur;
}

const utcMs = (iso: string) => {
  const [y, m, d] = iso.slice(0, 10).split('-').map(Number);
  return Date.UTC(y, m - 1, d);
};

// Số ngày từ `from` đến `to` (âm nếu `to` trước `from`).
export function diffDays(from: string, to: string): number {
  return Math.round((utcMs(to) - utcMs(from)) / 86400000);
}

export function fmtDate(iso: string | null | undefined): string {
  if (!iso) return '—';
  const [y, m, d] = iso.slice(0, 10).split('-');
  return `${d}/${m}/${y}`;
}

export function fmtDateTime(iso: string): string {
  const dt = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${pad(dt.getHours())}:${pad(dt.getMinutes())} ${pad(dt.getDate())}/${pad(dt.getMonth() + 1)}/${dt.getFullYear()}`;
}

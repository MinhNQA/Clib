// Quy tắc từ BRS mục 7 và SCR-02.

export const MIN_REASON = 10;

export const reasonLength = (s: string) => s.trim().length;

export function validateReason(s: string): string | null {
  if (reasonLength(s) < MIN_REASON) return `Lý do cần tối thiểu ${MIN_REASON} ký tự (không tính khoảng trắng đầu/cuối)`;
  return null;
}

export function validateCCCD(s: string): string | null {
  if (!/^\d{12}$/.test(s)) return 'Số CCCD gồm đúng 12 chữ số (BR-04)';
  return null;
}

export function validatePhone(s: string): string | null {
  if (!/^0\d{9}$/.test(s)) return 'SĐT gồm 10 chữ số, bắt đầu bằng 0 (BR-05)';
  return null;
}

export function validateUsername(s: string): string | null {
  const clean = s.trim();
  if (!/^[A-Za-z0-9][A-Za-z0-9._-]{3,29}$/.test(clean)) {
    return 'Tên đăng nhập gồm 4–30 ký tự không dấu (chữ, số, ., _, -), bắt đầu bằng chữ hoặc số (BR-71)';
  }
  return null;
}

export function validateLoginIdentifier(s: string): string | null {
  if (/^\d{12}$/.test(s) || /^0\d{9}$/.test(s)) return null;
  return 'Nhập số CCCD (12 chữ số) hoặc SĐT (10 chữ số, bắt đầu bằng 0)';
}

export function validatePassword(s: string): string | null {
  if (s.length < 8 || !/[A-Za-z]/.test(s) || !/\d/.test(s)) return 'Mật khẩu tối thiểu 8 ký tự, có cả chữ và số (BR-06)';
  return null;
}

export function validateName(s: string): string | null {
  const n = s.trim().length;
  if (n < 2 || n > 100) return 'Họ và tên 2–100 ký tự';
  return null;
}

export function validateBirthYear(s: string, now = new Date().getFullYear()): string | null {
  if (!/^\d{4}$/.test(s)) return 'Năm sinh gồm 4 chữ số';
  if (Number(s) > now) return 'Năm sinh không được lớn hơn năm hiện tại';
  return null;
}

export function validateImage(file: File | null): string | null {
  if (!file) return 'Vui lòng chọn ảnh chân dung';
  if (!/image\/(jpeg|png)/.test(file.type)) return 'Ảnh phải là JPG hoặc PNG (BR-07)';
  if (file.size > 5 * 1024 * 1024) return 'Ảnh tối đa 5 MB (BR-07)';
  return null;
}

// Đọc ảnh thành dataURL để lưu demo (không gửi đi đâu).
export function readAsDataURL(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result));
    r.onerror = () => reject(r.error);
    r.readAsDataURL(file);
  });
}

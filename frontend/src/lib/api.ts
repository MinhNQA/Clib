/// <reference types="vite/client" />
export type AppMode = 'demo' | 'live';
export const APP_MODE: AppMode =
  import.meta.env.VITE_APP_MODE === 'demo' ? 'demo' : 'live';

const API_BASE =
  (import.meta.env.VITE_API_BASE_URL as string | undefined) || '/api/v1';

export interface ApiErrorBody {
  error?: {
    code?: string;
    message?: string;
    details?: Record<string, unknown>;
    correlationId?: string;
  };
}

export class ApiError extends Error {
  public readonly status: number;
  public readonly code: string;

  constructor(status: number, code: string, message: string) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

const ERROR_MESSAGES_VI: Record<string, string> = {
  UNAUTHORIZED: 'Phiên đăng nhập đã hết hạn hoặc không hợp lệ.',
  FORBIDDEN: 'Bạn không có quyền thực hiện thao tác này.',
  NOT_FOUND: 'Không tìm thấy dữ liệu yêu cầu.',
  VALIDATION_ERROR: 'Dữ liệu nhập vào không hợp lệ.',
  ACCOUNT_ALREADY_EXISTS: 'Số điện thoại hoặc CCCD đã được đăng ký.',
  BORROWER_INELIGIBLE: 'Chỉ tài khoản đã duyệt và không bị khóa mới được mượn sách.',
  LOAN_LIMIT_REACHED: 'Bạn đã đạt giới hạn tối đa 2 phiếu mượn đang mở.',
  OVERDUE_LOAN_BLOCKS_BORROWING: 'Bạn đang có sách quá hạn, không thể mượn thêm.',
  DUPLICATE_OPEN_LOAN: 'Bạn đang có yêu cầu hoặc đang mượn tựa sách này.',
  NO_COPIES_AVAILABLE: 'Sách này hiện đã hết bản có sẵn.',
  DUPLICATE_BOOK_CODE: 'Mã sách này đã tồn tại, vui lòng nhập mã khác.',
  BOOK_HAS_OPEN_LOANS: 'Không thể xóa sách khi còn giao dịch đang mở.',
  TOTAL_BELOW_OPEN_LOANS: 'Số lượng sách không được nhỏ hơn số giao dịch đang mở.',
  INVALID_STATE_TRANSITION: 'Trạng thái phiếu mượn không hợp lệ để thực hiện thao tác này.',
  TOO_MANY_REQUESTS: 'Quá nhiều lần thử đăng nhập, vui lòng thử lại sau.',
};

async function request<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string> | undefined),
  };

  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
    credentials: 'include',
  });

  if (res.status === 204) {
    return undefined as T;
  }

  let body: ApiErrorBody & { data?: unknown; nextCursor?: string | null } = {};
  try {
    body = (await res.json()) as ApiErrorBody & {
      data?: unknown;
      nextCursor?: string | null;
    };
  } catch {
    // Empty or non-JSON response
  }

  if (!res.ok) {
    const code = body.error?.code || `HTTP_${res.status}`;
    const friendlyMessage =
      ERROR_MESSAGES_VI[code] ||
      body.error?.message ||
      'Đã xảy ra lỗi khi kết nối máy chủ.';
    throw new ApiError(res.status, code, friendlyMessage);
  }

  return body as T;
}

export const api = {
  get: <T>(path: string) => request<T>(path, { method: 'GET' }),
  post: <T>(path: string, body?: unknown) =>
    request<T>(path, {
      method: 'POST',
      body: body !== undefined ? JSON.stringify(body) : undefined,
    }),
  patch: <T>(path: string, body?: unknown) =>
    request<T>(path, {
      method: 'PATCH',
      body: body !== undefined ? JSON.stringify(body) : undefined,
    }),
};

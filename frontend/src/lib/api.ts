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
  SESSION_EXPIRED: 'Phiên đăng nhập đã hết hạn do không hoạt động trong 30 phút. Vui lòng đăng nhập lại.',
  FORBIDDEN: 'Bạn không có quyền thực hiện thao tác này.',
  NOT_FOUND: 'Không tìm thấy dữ liệu yêu cầu.',
  VALIDATION_ERROR: 'Dữ liệu nhập vào không hợp lệ.',
  ACCOUNT_ALREADY_EXISTS: 'Số điện thoại hoặc CCCD đã được đăng ký.',
  USERNAME_ALREADY_EXISTS: 'Tên đăng nhập đã được sử dụng.',
  INVALID_CURRENT_PASSWORD: 'Mật khẩu cũ không đúng.',
  PASSWORD_CHANGE_LOCKED: 'Bạn đã nhập sai mật khẩu cũ 5 lần liên tiếp. Chức năng đổi mật khẩu tạm khóa 15 phút.',
  LOGIN_LOCKED: 'Bạn đã đăng nhập sai 5 lần liên tiếp. Tài khoản bị tạm khóa đăng nhập trong 15 phút.',
  BORROWER_INELIGIBLE: 'Chỉ tài khoản đã duyệt và không bị khóa mới được mượn sách.',
  LOAN_LIMIT_REACHED: 'Bạn đã đạt giới hạn tối đa 2 phiếu mượn đang mở.',
  OVERDUE_LOAN_BLOCKS_BORROWING: 'Bạn đang có sách quá hạn, không thể mượn thêm.',
  DUPLICATE_OPEN_LOAN: 'Bạn đang có yêu cầu hoặc đang mượn tựa sách này.',
  NO_COPIES_AVAILABLE: 'Sách này hiện đã hết bản có sẵn.',
  DUPLICATE_BOOK_CODE: 'Mã sách này đã tồn tại, vui lòng nhập mã khác.',
  DUPLICATE_CATALOG_OPTION: 'Cột hoặc thể loại sách đã tồn tại (không phân biệt hoa thường và dấu tiếng Việt).',
  CATALOG_OPTION_IN_USE: 'Không thể xóa vì đang có sách thuộc cột hoặc thể loại này.',
  USER_HAS_OPEN_LOANS: 'Không thể khóa tài khoản khi còn giao dịch mượn/trả đang mở.',
  BOOK_HAS_OPEN_LOANS: 'Không thể xóa sách khi còn giao dịch đang mở.',
  TOTAL_BELOW_OPEN_LOANS: 'Số lượng sách không được nhỏ hơn số giao dịch đang mở.',
  INVALID_STATE_TRANSITION: 'Trạng thái không hợp lệ để thực hiện thao tác này.',
  SERVICE_UNAVAILABLE: 'Máy chủ dữ liệu tạm thời không khả dụng, vui lòng thử lại sau.',
  TOO_MANY_REQUESTS: 'Quá nhiều lần thử đăng nhập, vui lòng thử lại sau.',
};

const PREFER_SERVER_MESSAGE_CODES = new Set([
  'LOGIN_LOCKED',
  'DUPLICATE_CATALOG_OPTION',
  'CATALOG_OPTION_IN_USE',
  'VALIDATION_ERROR',
  'USER_HAS_OPEN_LOANS',
]);

async function request<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  if (APP_MODE === 'demo') {
    throw new ApiError(
      0,
      'DEMO_MODE_NO_BACKEND',
      'Chế độ demo hoạt động hoàn toàn trên trình duyệt, không kết nối máy chủ.'
    );
  }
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
    const friendlyMessage = PREFER_SERVER_MESSAGE_CODES.has(code)
      ? body.error?.message || ERROR_MESSAGES_VI[code] || 'Đã xảy ra lỗi khi kết nối máy chủ.'
      : ERROR_MESSAGES_VI[code] ||
        body.error?.message ||
        'Đã xảy ra lỗi khi kết nối máy chủ.';
    throw new ApiError(res.status, code, friendlyMessage);
  }

  return body as T;
}

function parseFilename(disposition: string | null, fallback: string): string {
  if (!disposition) return fallback;
  const match = disposition.match(/filename\*?=(?:UTF-8'')?["']?([^"';]+)["']?/i);
  if (match?.[1]) {
    try {
      return decodeURIComponent(match[1]);
    } catch {
      return match[1];
    }
  }
  return fallback;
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
  delete: <T>(path: string) => request<T>(path, { method: 'DELETE' }),
  upload: async <T>(path: string, formData: FormData): Promise<T> => {
    if (APP_MODE === 'demo') {
      throw new ApiError(
        0,
        'DEMO_MODE_NO_BACKEND',
        'Chế độ demo hoạt động hoàn toàn trên trình duyệt, không kết nối máy chủ.'
      );
    }
    const res = await fetch(`${API_BASE}${path}`, {
      method: 'POST',
      body: formData,
      credentials: 'include',
    });

    let body: ApiErrorBody & { data?: unknown } = {};
    try {
      body = (await res.json()) as ApiErrorBody & { data?: unknown };
    } catch {
      // Empty or non-JSON response
    }

    if (!res.ok) {
      const code = body.error?.code || `HTTP_${res.status}`;
      const friendlyMessage = PREFER_SERVER_MESSAGE_CODES.has(code)
        ? body.error?.message || ERROR_MESSAGES_VI[code] || 'Đã xảy ra lỗi khi tải tệp lên máy chủ.'
        : ERROR_MESSAGES_VI[code] ||
          body.error?.message ||
          'Đã xảy ra lỗi khi tải tệp lên máy chủ.';
      throw new ApiError(res.status, code, friendlyMessage);
    }

    return body as T;
  },
  download: async (path: string, fallbackFilename: string): Promise<void> => {
    if (APP_MODE === 'demo') {
      throw new ApiError(
        0,
        'DEMO_MODE_NO_BACKEND',
        'Chế độ demo hoạt động hoàn toàn trên trình duyệt, không kết nối máy chủ.'
      );
    }
    const res = await fetch(`${API_BASE}${path}`, {
      method: 'GET',
      credentials: 'include',
    });

    if (!res.ok) {
      let body: ApiErrorBody = {};
      try {
        body = (await res.json()) as ApiErrorBody;
      } catch {
        // Ignore non-JSON error
      }
      const code = body.error?.code || `HTTP_${res.status}`;
      const friendlyMessage = PREFER_SERVER_MESSAGE_CODES.has(code)
        ? body.error?.message || ERROR_MESSAGES_VI[code] || 'Không thể tải xuống tệp Excel.'
        : ERROR_MESSAGES_VI[code] ||
          body.error?.message ||
          'Không thể tải xuống tệp Excel.';
      throw new ApiError(res.status, code, friendlyMessage);
    }

    const blob = await res.blob();
    const filename = parseFilename(
      res.headers.get('Content-Disposition'),
      fallbackFilename
    );
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  },
};

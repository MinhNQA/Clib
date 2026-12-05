import { Request, Response, NextFunction } from 'express';
import multer from 'multer';
import { Errors } from '../shared/errors.js';

const XLSX_MIME =
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';

const storage = multer.memoryStorage();

const upload = multer({
  storage,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10 MB
  },
  fileFilter: (_req, file, cb) => {
    const name = file.originalname.toLowerCase();
    const isXlsxName = name.endsWith('.xlsx');
    const isXlsxMime =
      file.mimetype === XLSX_MIME ||
      file.mimetype === 'application/octet-stream';
    if (isXlsxName || isXlsxMime) {
      cb(null, true);
      return;
    }
    cb(Errors.validation('Vui lòng chọn tệp Excel (.xlsx) hợp lệ'));
  },
});

/**
 * Middleware accepting a single `.xlsx` file under the `file` field,
 * converting Multer size/format errors into standard validation AppErrors.
 */
export function uploadExcelSingle(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  upload.single('file')(req, res, (err: unknown) => {
    if (err) {
      if (err instanceof multer.MulterError) {
        if (err.code === 'LIMIT_FILE_SIZE') {
          next(Errors.validation('Tệp Excel vượt quá giới hạn tối đa 10 MB'));
          return;
        }
        next(Errors.validation(`Lỗi tải tệp lên: ${err.message}`));
        return;
      }
      next(err);
      return;
    }
    if (!req.file) {
      next(Errors.validation('Vui lòng chọn tệp Excel (.xlsx) để nhập'));
      return;
    }
    next();
  });
}

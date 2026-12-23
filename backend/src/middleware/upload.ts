import { Request, Response, NextFunction } from 'express';
import multer from 'multer';
import { Errors } from '../shared/errors.js';

const XLSX_MIME =
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';

const storage = multer.memoryStorage();

function excelFileFilter(
  _req: Request,
  file: Express.Multer.File,
  cb: multer.FileFilterCallback
) {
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
}

const upload = multer({
  storage,
  limits: {
    fileSize: 25 * 1024 * 1024, // 25 MB
  },
  fileFilter: excelFileFilter,
});

const uploadMember = multer({
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5 MB
  },
  fileFilter: excelFileFilter,
});

function createExcelSingleMiddleware(
  uploader: multer.Multer,
  maxSizeMb: number
) {
  return (req: Request, res: Response, next: NextFunction): void => {
    uploader.single('file')(req, res, (err: unknown) => {
      if (err) {
        if (err instanceof multer.MulterError) {
          if (err.code === 'LIMIT_FILE_SIZE') {
            next(
              Errors.validation(
                `Tệp Excel vượt quá giới hạn tối đa ${maxSizeMb} MB`
              )
            );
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
  };
}

/**
 * Middleware accepting a single `.xlsx` file under the `file` field (max 25 MB),
 * converting Multer size/format errors into standard validation AppErrors.
 */
export const uploadExcelSingle = createExcelSingleMiddleware(upload, 25);

/**
 * Middleware accepting a single `.xlsx` member import file (max 5 MB).
 */
export const uploadMemberExcelSingle = createExcelSingleMiddleware(
  uploadMember,
  5
);

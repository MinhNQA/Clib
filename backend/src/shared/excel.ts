import ExcelJS from 'exceljs';

export interface ImportRowError {
  row: number;
  message: string;
}

export interface ImportSummary {
  totalRows: number;
  createdCount: number;
  updatedCount: number;
  skippedCount: number;
  errors: ImportRowError[];
}

export interface ExcelColumnDef {
  header: string;
  key: string;
  width: number;
  numFmt?: string;
}

/**
 * Normalize an Excel header cell to a diacritic-free lowercase key
 * for resilient Vietnamese/English column matching.
 */
export function normalizeHeader(value: unknown): string {
  return String(value ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/gi, 'd')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

/**
 * Extract a plain string representation from any ExcelJS cell value.
 */
export function cellToString(value: ExcelJS.CellValue): string {
  if (value === null || value === undefined) return '';
  if (typeof value === 'string') return value.trim();
  if (typeof value === 'number' || typeof value === 'boolean') {
    return String(value).trim();
  }
  if (value instanceof Date) {
    return value.toISOString().slice(0, 10);
  }
  if (typeof value === 'object') {
    if ('richText' in value && Array.isArray(value.richText)) {
      return value.richText.map((part) => part.text).join('').trim();
    }
    if ('result' in value && value.result !== undefined) {
      return cellToString(value.result as ExcelJS.CellValue);
    }
    if ('text' in value && typeof value.text === 'string') {
      return value.text.trim();
    }
  }
  return String(value).trim();
}

export function escapeExcelFormula(value: unknown): unknown {
  if (typeof value === 'string' && /^[=+\-@\t\r]/.test(value)) {
    return `'${value}`;
  }
  return value;
}

/**
 * Build a styled `.xlsx` buffer from column definitions and row objects.
 */
export async function buildWorkbookBuffer(
  sheetName: string,
  columns: ExcelColumnDef[],
  rows: Record<string, unknown>[]
): Promise<Buffer> {
  const workbook = new ExcelJS.Workbook();
  workbook.created = new Date();
  const sheet = workbook.addWorksheet(sheetName);

  sheet.columns = columns.map((col) => ({
    header: col.header,
    key: col.key,
    width: col.width,
  }));

  const headerRow = sheet.getRow(1);
  headerRow.font = { bold: true };
  headerRow.fill = {
    type: 'pattern',
    pattern: 'solid',
    fgColor: { argb: 'FFEFEFEF' },
  };
  headerRow.eachCell((cell) => {
    cell.border = {
      bottom: { style: 'thin', color: { argb: 'FFC8C8CC' } },
    };
  });

  if (rows.length > 0) {
    const safeRows = rows.map((row) => {
      const safe: Record<string, unknown> = {};
      for (const [k, v] of Object.entries(row)) {
        safe[k] = escapeExcelFormula(v);
      }
      return safe;
    });
    sheet.addRows(safeRows);
  }

  columns.forEach((col, index) => {
    if (col.numFmt) {
      const sheetCol = sheet.getColumn(index + 1);
      sheetCol.numFmt = col.numFmt;
    }
  });

  const arrayBuffer = await workbook.xlsx.writeBuffer();
  return Buffer.from(arrayBuffer);
}

/**
 * Parse the first worksheet of an `.xlsx` buffer into normalized header-keyed rows.
 */
export async function parseFirstSheet(buffer: Buffer): Promise<{
  headers: string[];
  rows: Array<{ rowNumber: number; values: Record<string, string> }>;
}> {
  const workbook = new ExcelJS.Workbook();
  await workbook.xlsx.load(buffer as unknown as ArrayBuffer);

  const sheet = workbook.worksheets[0];
  if (!sheet) {
    return { headers: [], rows: [] };
  }

  const headerRow = sheet.getRow(1);
  const colToHeader = new Map<number, string>();
  const headers: string[] = [];

  headerRow.eachCell({ includeEmpty: false }, (cell, colNumber) => {
    const normalized = normalizeHeader(cellToString(cell.value));
    if (normalized) {
      colToHeader.set(colNumber, normalized);
      headers.push(normalized);
    }
  });

  const rows: Array<{ rowNumber: number; values: Record<string, string> }> = [];
  sheet.eachRow({ includeEmpty: false }, (row, rowNumber) => {
    if (rowNumber < 2) return;
    const values: Record<string, string> = {};
    let hasValue = false;

    for (const [colNumber, headerKey] of colToHeader.entries()) {
      const cellVal = cellToString(row.getCell(colNumber).value);
      values[headerKey] = cellVal;
      if (cellVal !== '') hasValue = true;
    }

    if (hasValue) {
      rows.push({ rowNumber, values });
    }
  });

  return { headers, rows };
}

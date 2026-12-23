import { Request, Response, NextFunction } from 'express';
import { catalogService } from './catalog.service.js';
import { Role } from '../accounts/user.model.js';

export const catalogController = {
  async listPublic(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const search =
        typeof req.query.search === 'string' ? req.query.search : undefined;
      const limit = Math.max(1, Math.min(Number(req.query.limit) || 50, 10000));
      const cursor =
        typeof req.query.cursor === 'string' ? req.query.cursor : undefined;
      const result = await catalogService.listBooks({
        search,
        activeOnly: true,
        limit,
        cursor,
      });
      res.json(result);
    } catch (err) {
      next(err);
    }
  },

  async listStaff(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const search =
        typeof req.query.search === 'string' ? req.query.search : undefined;
      const limit = Math.max(1, Math.min(Number(req.query.limit) || 50, 10000));
      const cursor =
        typeof req.query.cursor === 'string' ? req.query.cursor : undefined;
      const result = await catalogService.listBooks({
        search,
        activeOnly: true,
        limit,
        cursor,
      });
      res.json(result);
    } catch (err) {
      next(err);
    }
  },

  async exportExcel(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const template = req.query.template === 'true';
      const buffer = await catalogService.exportBooksExcel({
        template,
        actorId: req.user!.userId,
        actorRole: req.user!.role as Role,
      });
      const filename = template
        ? 'mau-nhap-sach-clib.xlsx'
        : 'danh-muc-sach-clib.xlsx';
      res.setHeader(
        'Content-Type',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
      );
      res.setHeader(
        'Content-Disposition',
        `attachment; filename="${filename}"`
      );
      res.send(buffer);
    } catch (err) {
      next(err);
    }
  },

  async importExcel(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const summary = await catalogService.importBooksExcel(
        req.file!.buffer,
        req.user!.userId,
        req.user!.role as Role
      );
      res.json({ data: summary });
    } catch (err) {
      next(err);
    }
  },

  async create(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const book = await catalogService.createBook(
        req.body,
        req.user!.userId,
        req.user!.role as Role
      );
      res.status(201).json({ data: book });
    } catch (err) {
      next(err);
    }
  },

  async update(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const book = await catalogService.updateBook(
        String(req.params.id),
        req.body,
        req.user!.userId,
        req.user!.role as Role
      );
      res.json({ data: book });
    } catch (err) {
      next(err);
    }
  },

  async bulkUpdate(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const result = await catalogService.bulkUpdateBooks(
        req.body.bookIds,
        {
          column: req.body.column,
          type: req.body.type,
          totalCopies: req.body.totalCopies,
          note: req.body.note,
        },
        req.user!.userId,
        req.user!.role as Role
      );
      res.json({ data: result });
    } catch (err) {
      next(err);
    }
  },

  async bulkDelete(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const result = await catalogService.bulkDeleteBooks(
        req.body.bookIds,
        req.user!.userId,
        req.user!.role as Role
      );
      res.json({ data: result });
    } catch (err) {
      next(err);
    }
  },

  async listOptions(
    _req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const data = await catalogService.listCatalogOptions();
      res.json({ data });
    } catch (err) {
      next(err);
    }
  },

  async createOption(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const data = await catalogService.createCatalogOption(
        req.body.kind,
        req.body.name,
        req.user!.userId,
        req.user!.role as Role
      );
      res.status(201).json({ data });
    } catch (err) {
      next(err);
    }
  },

  async updateOption(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const data = await catalogService.updateCatalogOption(
        String(req.params.id),
        req.body.name,
        req.user!.userId,
        req.user!.role as Role
      );
      res.json({ data });
    } catch (err) {
      next(err);
    }
  },

  async deleteOption(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const data = await catalogService.deleteCatalogOption(
        String(req.params.id),
        req.user!.userId,
        req.user!.role as Role
      );
      res.json({ data });
    } catch (err) {
      next(err);
    }
  },

  async deduplicateOptions(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const data = await catalogService.deduplicateAndSyncOptions({
        actorId: req.user!.userId,
        actorRole: req.user!.role as Role,
      });
      res.json({ data });
    } catch (err) {
      next(err);
    }
  },
};

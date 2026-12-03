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
      const limit = Math.min(Number(req.query.limit) || 50, 100);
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
      const limit = Math.min(Number(req.query.limit) || 50, 100);
      const cursor =
        typeof req.query.cursor === 'string' ? req.query.cursor : undefined;
      const result = await catalogService.listBooks({
        search,
        activeOnly: false,
        limit,
        cursor,
      });
      res.json(result);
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
};

import { Request, Response, NextFunction } from 'express';
import { holidaysService } from './holidays.service.js';

export const holidaysController = {
  async list(_req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const items = await holidaysService.list();
      res.json({ data: items });
    } catch (err) {
      next(err);
    }
  },

  async create(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const holiday = await holidaysService.create(
        req.body.date,
        req.body.name,
        req.user!.userId
      );
      res.status(201).json({ data: holiday });
    } catch (err) {
      next(err);
    }
  },

  async remove(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const result = await holidaysService.remove(
        String(req.params.id),
        req.user!.userId
      );
      res.json({ data: result });
    } catch (err) {
      next(err);
    }
  },
};

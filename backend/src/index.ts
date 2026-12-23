import express, { Request, Response } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { connectDB } from './config/db.js';
import { errorHandler } from './middleware/error-handler.js';
import { sanitizeInput } from './middleware/sanitize.js';
import { csrfProtect, getAllowedOrigins } from './middleware/csrf.js';
import { authRouter } from './modules/auth/auth.routes.js';
import { accountsRouter } from './modules/accounts/accounts.routes.js';
import { catalogRouter } from './modules/catalog/catalog.routes.js';
import { loansRouter } from './modules/loans/loans.routes.js';
import { notificationRouter } from './modules/notifications/notification.routes.js';
import { auditRouter } from './modules/audit/audit.routes.js';
import { holidaysRouter } from './modules/holidays/holidays.routes.js';
import { openApiSpec } from './openapi.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

if (process.env.VERCEL || process.env.NODE_ENV === 'production') {
  app.set('trust proxy', 1);
}

app.use(helmet());
app.use(
  cors({
    origin: getAllowedOrigins(),
    credentials: true,
  })
);
app.use(express.json({ limit: '10mb' }));
app.use(sanitizeInput);
app.use(cookieParser());
app.use(csrfProtect);

app.get('/api/health', async (_req: Request, res: Response) => {
  if (mongoose.connection.readyState !== 1) {
    await connectDB().catch(() => {});
  }
  res.json({
    status: 'ok',
    message: 'Clib backend is running',
    db: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
    timestamp: new Date().toISOString(),
  });
});

app.use('/api/v1', async (_req, _res, next) => {
  try {
    await connectDB();
    next();
  } catch (err) {
    next(err);
  }
});

app.get('/api/v1/openapi.json', (_req: Request, res: Response) => {
  res.json(openApiSpec);
});

app.use('/api/v1', authRouter);
app.use('/api/v1', accountsRouter);
app.use('/api/v1', catalogRouter);
app.use('/api/v1', loansRouter);
app.use('/api/v1', notificationRouter);
app.use('/api/v1', auditRouter);
app.use('/api/v1', holidaysRouter);

app.use(errorHandler);

if (!process.env.VERCEL) {
  connectDB()
    .then(() => {
      app.listen(PORT, () => {
        console.log(`Server is running on http://localhost:${PORT}`);
      });
    })
    .catch((err) => {
      console.error(
        'Failed to connect to MongoDB:',
        err instanceof Error ? err.message : 'Unknown error'
      );
      process.exit(1);
    });
}

export default app;

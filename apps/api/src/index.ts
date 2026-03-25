import express from 'express';
import cors from 'cors';
import { env } from './config/env';
import { connectDatabase } from './config/database';
import { requestIdMiddleware } from './middleware/requestId';
import { errorHandler } from './middleware/errorHandler';
import authRoutes from './modules/auth/auth.routes';
import adminCourseRoutes from './modules/admin/course/course.routes';
import adminModuleRoutes from './modules/admin/module/module.routes';
import adminLessonRoutes from './modules/admin/lesson/lesson.routes';
import adminMediaRoutes from './modules/admin/media/media.routes';
import { userCourseRoutes } from './modules/user/course/course.routes';
import { userLessonRoutes } from './modules/user/lesson/lesson.routes';
import { userAiRoutes } from './modules/user/ai/ai.routes';
import { userQuestRoutes } from './modules/user/quest/quest.routes';
import { adminGamificationRoutes } from './modules/admin/gamification/gamification.routes';
import { userProfileRoutes } from './modules/user/profile/profile.routes';
import { userStoreRoutes } from './modules/user/store/store.routes';
import { userSpeakingRoutes } from './modules/user/speaking/speaking.routes';
import path from 'path';

const app = express();


// Global middleware
app.use(cors({ origin: env.CORS_ORIGIN, credentials: true }));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(requestIdMiddleware);

// Health check
app.get('/api/v1/health', (_req, res) => {
  res.json({
    success: true,
    data: {
      status: 'ok',
      timestamp: new Date().toISOString(),
      environment: env.NODE_ENV,
    },
    meta: {
      requestId: (_req as any).requestId,
      timestamp: new Date().toISOString(),
    },
  });
});

// Routes
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/admin/courses', adminCourseRoutes);
app.use('/api/v1/admin/modules', adminModuleRoutes);
app.use('/api/v1/admin/lessons', adminLessonRoutes);
app.use('/api/v1/admin/media', adminMediaRoutes);
app.use('/api/v1/admin/gamification', adminGamificationRoutes);


// User Routes
app.use('/api/v1/user/courses', userCourseRoutes);
app.use('/api/v1/user/lessons', userLessonRoutes);
app.use('/api/v1/user/ai', userAiRoutes);
app.use('/api/v1/user/speaking', userSpeakingRoutes);
app.use('/api/v1/user/profile', userProfileRoutes);
app.use('/api/v1/user/quests', userQuestRoutes);
app.use('/api/v1/user/store', userStoreRoutes);

// Static file serving for uploads

app.use('/uploads', express.static(path.join(process.cwd(), 'public/uploads')));

// Error handler (must be last)
app.use(errorHandler);

// Start server
async function start() {
  await connectDatabase();

  app.listen(env.PORT, () => {
    console.log(`🚀 EnglishUp API running on http://localhost:${env.PORT}`);
    console.log(`📖 Environment: ${env.NODE_ENV}`);
  });
}

start().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});

export default app;

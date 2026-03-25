import { Request, Response } from 'express';
import { UserAiService } from './ai.service';
import { z } from 'zod';

export class UserAiController {
  static async getSession(req: Request, res: Response) {
    try {
      const { lessonId } = req.params;
      const userId = req.user?.userId;
      
      if (!userId) {
          res.status(401).json({ success: false, message: 'Unauthorized' });
          return;
      }

      const session = await UserAiService.getOrCreateSession(userId, lessonId as string);
      res.json({ success: true, data: session });
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async sendMessage(req: Request, res: Response) {
    try {
      const userId = req.user?.userId;
      const { lessonId } = req.params;
      const { message, context } = z.object({
        message: z.string().min(1),
        context: z.string().optional()
      }).parse(req.body);

      if (!userId) {
          res.status(401).json({ success: false, message: 'Unauthorized' });
          return;
      }

      const reply = await UserAiService.sendMessage(userId, lessonId, message, context || '');
      res.json({ success: true, data: reply });
    } catch (error: any) {
      if (error instanceof z.ZodError) {
          res.status(400).json({ success: false, errors: error.errors });
          return;
      }
      res.status(500).json({ success: false, message: error.message });
    }
  }
}

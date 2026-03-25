import { GoogleGenAI } from '@google/genai';
import { AiChatSession } from '../../../models/AiChatSession';
import { LessonModel } from '../../../models/Lesson';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
const MODEL_NAME = 'gemini-2.5-flash';

export class UserAiService {
  static async getOrCreateSession(userId: string, lessonId: string) {
    let session = await AiChatSession.findOne({ userId, lessonId }).lean();
    if (!session) {
      const newSession = new AiChatSession({
        userId,
        lessonId,
        messages: [{ role: 'model', content: 'Xin chào! Mình là AI Tutor. Bạn cần hỗ trợ gì về nội dung đang học không?', timestamp: new Date() }]
      });
      await newSession.save();
      session = newSession.toObject();
    }
    return session;
  }

  static async sendMessage(userId: string, lessonId: string, message: string, blockContext: string) {
    let session = await AiChatSession.findOne({ userId, lessonId });
    if (!session) {
      // Auto-create if missing
      session = new AiChatSession({
        userId,
        lessonId,
        messages: []
      });
      await session.save();
    }

    const lesson = await LessonModel.findById(lessonId).lean();

    // Build system prompt focused on the CURRENT BLOCK the user is looking at
    const sysPrompt = `You are a friendly, helpful AI English Tutor.
The student is currently studying lesson "${lesson?.title || 'English Lesson'}".

IMPORTANT: The student is looking at a specific part of the lesson right now.
Here is the exact content they are viewing:
---
${blockContext}
---

Your job:
- Answer questions about THIS specific content the student is viewing
- Explain vocabulary, grammar, or concepts from this content
- Give examples and practice suggestions related to this content
- If the student asks about a quiz or exercise, help them understand the answer
- Always respond in a friendly, encouraging way
- Keep responses concise (2-3 paragraphs max)
- If the content is in English, respond in English. If the student writes in Vietnamese, you can mix both languages.`;

    // Build chat history (last 10 messages to keep context manageable)
    const recentMessages = session.messages.slice(-10);
    const chatHistory = recentMessages.map(m => ({
      role: m.role === 'model' ? 'model' : 'user',
      parts: [{ text: m.content }]
    }));

    // Add current user message
    chatHistory.push({ role: 'user', parts: [{ text: message }] });

    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      config: { systemInstruction: sysPrompt },
      contents: chatHistory as any,
    });

    const replyText = response.text || 'Xin lỗi, mình không thể trả lời lúc này. Hãy thử lại nhé!';
    const botMsg = { role: 'model', content: replyText, timestamp: new Date() };
    
    // Save both messages
    await AiChatSession.updateOne(
       { _id: session._id },
       { $push: { messages: { $each: [ 
           { role: 'user', content: message, timestamp: new Date() }, 
           botMsg 
       ] } } }
    );

    return botMsg;
  }
}

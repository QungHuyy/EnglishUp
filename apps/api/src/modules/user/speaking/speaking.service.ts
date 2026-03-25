import { GoogleGenAI } from '@google/genai';
import { AppError } from '../../../utils/appError';
import { ErrorCode } from '@englishup/shared-types';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
const MODEL_NAME = 'gemini-2.5-flash';

export class UserSpeakingService {
  
  /**
   * Evaluates pronunciation of a single static phrase.
   */
  static async evaluatePronunciation(audioBase64: string, mimeType: string, targetText: string, teacherPrompt: string) {
    try {
      const systemInstruction = teacherPrompt || `Bạn là giáo viên chấm điểm đọc tiếng Anh. Hãy đánh giá phát âm của học viên khi họ đọc câu sau: "${targetText}". Hãy chấm cực kỳ công tâm, trả về định dạng JSON bao gồm: {"score": <number 0-100>, "feedback": "<chuỗi nhận xét lỗi sai/gợi ý>"}. Không trả về bất kỳ text nào ngoài JSON.`;
      
      const audioPart = {
        inlineData: {
          data: audioBase64,
          mimeType: mimeType || 'audio/webm'
        }
      };

      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        config: { systemInstruction, responseMimeType: "application/json" },
        contents: [{ role: 'user', parts: [audioPart, { text: `Tôi vừa đọc câu: "${targetText}". Hãy đánh giá tôi.` }] }],
      });

      const textRes = response.text;
      if (!textRes) throw new Error('No response from AI');
      
      return JSON.parse(textRes);
    } catch (err: any) {
      console.error('Gemini Pronunciation Evaluation Error:', err);
      throw new AppError('Không thể xử lý âm thanh lúc này.', 500, ErrorCode.AI_PROVIDER_UNAVAILABLE);
    }
  }

  /**
   * Generates the opening line for the Roleplay scenario.
   */
  static async startRoleplay(scenarioPrompt: string) {
    try {
       const systemInstruction = `${scenarioPrompt}\n\nNhiệm vụ của bạn bây giờ là: Bắt chuyện và nói câu đầu tiên để mở màn cuộc hội thoại với người dùng. (Chỉ trả về lời nói của bạn bằng văn bản trơn, không in đậm, không nháy kép, không có mô tả hành động). Ngôn ngữ trả lời phải là tiếng Anh.`;
       
       const response = await ai.models.generateContent({
         model: MODEL_NAME,
         config: { systemInstruction },
         contents: [{ role: 'user', parts: [{ text: "Hãy bắt đầu đi!" }] }],
       });

       return response.text || 'Hello there, how can I help you today?';
    } catch (err) {
       console.error('Gemini Start Roleplay Error:', err);
       return 'Hello! I am ready when you are.';
    }
  }

  /**
   * Handles a back-and-forth conversation turn, taking audio input.
   */
  static async turnRoleplay(audioBase64: string, mimeType: string, history: any[], scenarioPrompt: string) {
    try {
      const systemInstruction = `${scenarioPrompt}\n\nHãy đóng vai dựa theo kịch bản trên và đối đáp lại một cách tự nhiên, ngắn gọn (dưới 40 chữ). Chỉ trả về lời nói của bạn bằng văn bản trơn, không có mô tả hành động.`;
      
      const audioPart = {
        inlineData: {
          data: audioBase64,
          mimeType: mimeType || 'audio/webm'
        }
      };

      // Convert local history schema to Gemini standard
      // local: { role: 'bot'|'user', content: '...' }
      const formattedHistory = history.map(msg => ({
         role: msg.role === 'bot' ? 'model' : 'user', // "bot" -> "model"
         parts: [{ text: msg.content }]
      }));

      // Append current audio
      const allContents = [
        ...formattedHistory,
        { role: 'user', parts: [audioPart] }
      ];

      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        config: { systemInstruction },
        contents: allContents as any,
      });

      return response.text || 'I see. Please continue.';
    } catch (err) {
      console.error('Gemini Roleplay Turn Error:', err);
      throw new AppError('Could not process speech.', 500, ErrorCode.AI_PROVIDER_UNAVAILABLE);
    }
  }

  /**
   * Evaluates the entire transcript of a Roleplay session based on conditions.
   */
  static async evaluateRoleplay(transcript: any[], passCondition: string) {
    try {
       const systemInstruction = `Bạn là giám khảo đánh giá một cuộc hội thoại giao tiếp tiếng Anh.
Học viên phải đạt được yêu cầu sau để vượt qua: "${passCondition}".
Dưới đây là lịch sử cuộc gọi. Hãy đánh giá học viên (người có role="user") và trả về kết quả định dạng JSON:
{"score": <number 0-100>, "feedback": "<lời nhận xét chi tiết và khuyên học viên cách cải thiện>"}
Chỉ trả về JSON, không thêm bất kỳ text nào khác.`;

       const transcriptText = transcript.map(t => `${t.role}: ${t.content}`).join('\n');

       const response = await ai.models.generateContent({
         model: MODEL_NAME,
         config: { systemInstruction, responseMimeType: "application/json" },
         contents: [{ role: 'user', parts: [{ text: transcriptText }] }],
       });

       return JSON.parse(response.text || '{"score": 0, "feedback": "Failed to evaluate"}');
    } catch (err) {
       console.error('Gemini Roleplay Evaluation Error:', err);
       throw new AppError('Could not evaluate script.', 500, ErrorCode.AI_PROVIDER_UNAVAILABLE);
    }
  }
}

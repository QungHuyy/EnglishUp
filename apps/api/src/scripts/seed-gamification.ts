import mongoose from 'mongoose';
import { env } from '../config/env';
import { SystemSettingModel } from '../models/SystemSetting';
import { StoreItemModel } from '../models/StoreItem';
import { QuestTemplateModel, QuestActionType } from '../models/QuestTemplate';

async function seedGamification() {
  try {
    console.log('⏳ Connecting to MongoDB...');
    await mongoose.connect(env.MONGODB_URI);
    
    // Seed Settings
    console.log('⏳ Seeding System Settings...');
    await SystemSettingModel.findOneAndUpdate({ key: 'exp_per_lesson' }, { value: 10, description: 'EXP thưởng khi hoàn thành bài học' }, { upsert: true });
    await SystemSettingModel.findOneAndUpdate({ key: 'coins_per_perfect_quiz' }, { value: 5, description: 'Coins thưởng khi làm bài Quiz đúng 100%' }, { upsert: true });
    await SystemSettingModel.findOneAndUpdate({ key: 'streak_bonus' }, { value: 50, description: 'Bonus coins khi đặt cược hoặc đạt chuỗi dài' }, { upsert: true });

    // Seed Quests
    console.log('⏳ Seeding Quest Templates...');
    if ((await QuestTemplateModel.countDocuments()) === 0) {
       await QuestTemplateModel.insertMany([
         { title: 'Học một bài học mới', description: 'Hoàn thành 1 bài học', actionType: QuestActionType.COMPLETE_LESSON, targetAmount: 1, rewardType: 'EXP', rewardAmount: 20 },
         { title: 'Thợ săn kinh nghiệm', description: 'Tích luỹ 50 EXP', actionType: QuestActionType.EARN_EXP, targetAmount: 50, rewardType: 'COINS', rewardAmount: 10 },
         { title: 'Chuẩn không điểm trừ', description: 'Đạt điểm tuyệt đối 100%', actionType: QuestActionType.COMPLETE_QUIZ_PERFECT, targetAmount: 1, rewardType: 'COINS', rewardAmount: 15 }
       ]);
    }

    // Seed Items
    console.log('⏳ Seeding Store Items...');
    if ((await StoreItemModel.countDocuments()) === 0) {
       await StoreItemModel.insertMany([
         { title: 'Phỏng Vấn Xin Việc (Tech)', description: 'Thử thách kỹ năng trả lời phỏng vấn tiếng Anh với HR.', price: 100, type: 'ROLEPLAY', imageUrl: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=400' },
         { title: 'Thương lượng Lương', description: 'Kỹ năng đàm phán lương bổng trong môi trường quốc tế.', price: 150, type: 'ROLEPLAY', imageUrl: 'https://images.unsplash.com/photo-1556761175-5973dc0f32b7?auto=format&fit=crop&q=80&w=400' }
       ]);
    }

    console.log('✅ Gamification seed data inserted successfully.');
    process.exit(0);
  } catch (err) {
    console.error('❌ Error seeding Gamification data:', err);
    process.exit(1);
  }
}
seedGamification();

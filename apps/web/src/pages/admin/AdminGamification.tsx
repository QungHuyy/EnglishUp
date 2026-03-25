import React, { useState, useEffect } from 'react';
import { Target, Gift, Settings, Plus, Edit2, Trash2 } from 'lucide-react';

export const AdminGamification: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'settings' | 'store' | 'quests'>('settings');

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
           <h1 className="text-3xl font-bold mb-1 text-white">Gamification Configuration</h1>
           <p className="text-gray-400">Manage global settings, store items, and quest templates</p>
        </div>
      </div>

      <div className="border-b border-gray-800">
        <nav className="-mb-px flex space-x-8">
          <button
            onClick={() => setActiveTab('settings')}
            className={`${activeTab === 'settings' ? 'border-primary text-primary' : 'border-transparent text-gray-400 hover:text-gray-200 hover:border-gray-600'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm flex items-center transition-colors`}
          >
            <Settings className="w-4 h-4 mr-2" /> Global Settings
          </button>
          <button
            onClick={() => setActiveTab('store')}
            className={`${activeTab === 'store' ? 'border-primary text-primary' : 'border-transparent text-gray-400 hover:text-gray-200 hover:border-gray-600'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm flex items-center transition-colors`}
          >
            <Gift className="w-4 h-4 mr-2" /> Store Items Manager
          </button>
          <button
            onClick={() => setActiveTab('quests')}
            className={`${activeTab === 'quests' ? 'border-primary text-primary' : 'border-transparent text-gray-400 hover:text-gray-200 hover:border-gray-600'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm flex items-center transition-colors`}
          >
            <Target className="w-4 h-4 mr-2" /> Daily Quest Templates
          </button>
        </nav>
      </div>

      <div className="mt-6">
        {activeTab === 'settings' && <GlobalSettingsTab />}
        {activeTab === 'store' && <StoreItemsTab />}
        {activeTab === 'quests' && <QuestTemplatesTab />}
      </div>
    </div>
  );
};

// --- Sub Components (Mocking API calls for simplicity) ---

const GlobalSettingsTab = () => {
  const [settings, setSettings] = useState([
    { key: 'exp_per_lesson', value: 10, description: 'EXP awarded for completing a lesson.' },
    { key: 'coins_per_perfect_quiz', value: 5, description: 'Coins awarded for perfect quiz score.' },
    { key: 'streak_bonus_coins', value: 15, description: 'Bonus coins for hitting 7 day streak.' }
  ]);

  return (
    <div className="card p-6">
      <h3 className="text-lg font-medium text-white mb-4">Global Reward Multipliers</h3>
      <div className="space-y-4">
        {settings.map((s, idx) => (
          <div key={s.key} className="flex flex-col mb-4">
            <label className="text-sm font-medium text-gray-300 mb-1">{s.key}</label>
            <p className="text-xs text-gray-500 mb-2">{s.description}</p>
            <input 
              type="number" 
              className="input-field w-1/3" 
              value={s.value} 
              onChange={e => {
                const newSett = [...settings];
                newSett[idx].value = parseInt(e.target.value);
                setSettings(newSett);
              }}
            />
          </div>
        ))}
        <button className="mt-4 btn-primary">Save Configuration</button>
      </div>
    </div>
  );
};

const StoreItemsTab = () => {
  return (
    <div className="card p-0 overflow-hidden">
      <div className="p-4 border-b border-gray-800 flex justify-between items-center bg-gray-900/50">
        <h3 className="text-lg font-medium text-white">Store Items</h3>
        <button className="btn-primary flex items-center gap-2 text-sm text-white">
          <Plus size={16} /> Add Item
        </button>
      </div>
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-gray-800/50 border-b border-gray-800">
            <th className="px-6 py-4 font-medium text-gray-400 text-sm w-1/3">Title</th>
            <th className="px-6 py-4 font-medium text-gray-400 text-sm">Price</th>
            <th className="px-6 py-4 font-medium text-gray-400 text-sm">Type</th>
            <th className="px-6 py-4 font-medium text-gray-400 text-sm text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr className="border-b border-gray-800/50 hover:bg-gray-800/30 transition-colors group">
            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-white group-hover:text-primary transition-colors">Phỏng Vấn Xin Việc (Tech)</td>
            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">100 Coins</td>
            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">ROLEPLAY</td>
            <td className="px-6 py-4 whitespace-nowrap text-right">
               <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                 <button className="p-2 text-primary hover:text-white bg-primary/10 rounded-md hover:bg-primary/20 transition-colors" title="Edit Item"><Edit2 size={16}/></button>
                 <button className="p-2 text-red-400 hover:text-red-300 bg-red-400/10 rounded-md hover:bg-red-400/20 transition-colors" title="Delete Item"><Trash2 size={16}/></button>
               </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

const QuestTemplatesTab = () => {
    return (
        <div className="card p-0 overflow-hidden">
          <div className="p-4 border-b border-gray-800 flex justify-between items-center bg-gray-900/50">
            <h3 className="text-lg font-medium text-white">Quest Templates</h3>
            <button className="btn-primary flex items-center gap-2 text-sm text-white">
              <Plus size={16} /> Add Template
            </button>
          </div>
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-800/50 border-b border-gray-800">
                <th className="px-6 py-4 font-medium text-gray-400 text-sm w-1/3">Title</th>
                <th className="px-6 py-4 font-medium text-gray-400 text-sm">Action</th>
                <th className="px-6 py-4 font-medium text-gray-400 text-sm">Reward</th>
                <th className="px-6 py-4 font-medium text-gray-400 text-sm text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-800/50 hover:bg-gray-800/30 transition-colors group">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-white group-hover:text-primary transition-colors">Chuẩn không điểm trừ</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">COMPLETE_QUIZ_PERFECT x 1</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">15 Coins, 20 EXP</td>
                <td className="px-6 py-4 whitespace-nowrap text-right">
                  <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                     <button className="p-2 text-primary hover:text-white bg-primary/10 rounded-md hover:bg-primary/20 transition-colors" title="Edit Template"><Edit2 size={16}/></button>
                     <button className="p-2 text-red-400 hover:text-red-300 bg-red-400/10 rounded-md hover:bg-red-400/20 transition-colors" title="Delete Template"><Trash2 size={16}/></button>
                   </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      );
};

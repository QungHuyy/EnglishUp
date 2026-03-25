import { useEffect, useState, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle, Bot, RotateCcw, Trophy, XCircle } from 'lucide-react';
import { apiClient } from '../api/client';
import { Lesson, ContentBlock } from '@englishup/shared-types';
import { BlockRenderer } from '../components/BlockRenderer';
import { AIChatPanel } from '../components/AIChatPanel';

// Block types that require user interaction to pass
const INTERACTIVE_BLOCK_TYPES = ['QUIZ', 'FILL_BLANK', 'SPEAKING_PRONUNCIATION', 'SPEAKING_ROLEPLAY'];

// Block types considered "theory" — no interaction required 
const THEORY_BLOCK_TYPES = ['RICH_TEXT', 'READING_PASSAGE', 'GRAMMAR_NOTE', 'FILE_ATTACHMENT', 'VIDEO_PLAYER', 'AUDIO_CLIP', 'FLASHCARD', 'VOCAB_SET', 'DIALOGUE', 'TIP_BOX', 'PRONUNCIATION_NOTE'];

export const LessonPlayer = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState<{ lesson: Lesson, progress: any } | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [interactiveStates, setInteractiveStates] = useState<Record<string, any>>({});
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [currentBlockIndex, setCurrentBlockIndex] = useState(0);
  
  // Duolingo flow states
  const [showResult, setShowResult] = useState<'success' | 'retry' | null>(null);
  const [failedBlockIds, setFailedBlockIds] = useState<string[]>([]);

  useEffect(() => {
    const fetchLesson = async () => {
      try {
        const res = await apiClient.get<any>(`/user/lessons/${id}`);
        setData(res.data);
        
        // If the user hasn't completed the lesson, optionally we could restore 
        // their progress mid-lesson here, but for now we just rely on filtering
        // since the requirement for < 70% is a forced loop in the same session.
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };
    if (id) fetchLesson();
  }, [id]);

  // Filter out blocks that were already passed IF the user is re-entering to get 100%
  // We only show blocks that are NOT interactive OR interactive blocks that they haven't passed
  const isCompleted = data?.progress?.status === 'COMPLETED';
  const passedBlockIds = data?.progress?.passedBlocks || [];
  
  const blocks = (data?.lesson?.blocks || []).filter((b: any) => {
    // If they haven't completed the lesson, show everything
    if (!isCompleted) return true;
    
    // If they HAVE completed the lesson (e.g. >= 70%), but re-entered, 
    // hide the interactive blocks they already passed to only show their mistakes
    if (INTERACTIVE_BLOCK_TYPES.includes(b.type)) {
      return !passedBlockIds.includes(b.blockId);
    }
    return false; // Hide theory blocks on retry loop to focus on mistakes
  });
  
  const totalBlocks = blocks.length;
  // If no blocks left (they got 100%), just show a placeholder or the first block
  const currentBlock = blocks[currentBlockIndex] || (data?.lesson?.blocks || [])[0] || null;

  // Check if this lesson is theory-only (no interactive blocks)
  const isTheoryOnly = (data?.lesson?.blocks || []).every((b: any) => THEORY_BLOCK_TYPES.includes(b.type));

  // Check if current block is interactive  
  const isCurrentBlockInteractive = currentBlock ? INTERACTIVE_BLOCK_TYPES.includes(currentBlock.type) : false;

  // Check if current interactive block has been answered (pass or fail)
  const currentBlockId = currentBlock?.blockId || currentBlockIndex.toString();
  const currentBlockState = interactiveStates[currentBlockId];
  const hasAnsweredCurrent = isCurrentBlockInteractive ? !!currentBlockState : true;

  const handleInteractiveAction = useCallback(async (blockId: string, payload: any) => {
    setInteractiveStates(prev => ({ ...prev, [blockId]: payload }));
    
    if (payload.passed) {
      try {
        await apiClient.post(`/user/lessons/${id}/events`, {
          eventType: 'BLOCK_COMPLETED',
          data: { blockId }
        });
      } catch (e) {}
    }
  }, [id, interactiveStates]);

  const checkAllInteractiveBlocks = useCallback(() => {
    const interactiveBlocks = blocks.filter((b: any) => INTERACTIVE_BLOCK_TYPES.includes(b.type));
    const failed: string[] = [];
    
    for (const block of interactiveBlocks) {
      const bid = block.blockId || '';
      const state = interactiveStates[bid];
      if (!state || !state.passed) {
        failed.push(bid);
      }
    }
    
    const passCount = interactiveBlocks.length - failed.length;
    const passPercentage = interactiveBlocks.length > 0 ? (passCount / interactiveBlocks.length) * 100 : 100;
    
    return { failed, passPercentage };
  }, [blocks, interactiveStates]);

  const handleNext = useCallback(() => {
    if (currentBlockIndex < totalBlocks - 1) {
      setCurrentBlockIndex(i => i + 1);
    }
  }, [currentBlockIndex, totalBlocks]);

  const handleFinish = useCallback(async () => {
    if (isTheoryOnly) {
      // Theory lesson: just complete it
      try {
        await apiClient.post(`/user/lessons/${id}/events`, { eventType: 'COMPLETE_LESSON', data: {} });
        setShowResult('success');
      } catch (e) {}
      return;
    }

    // Exercise lesson: check interactive blocks
    const { failed, passPercentage } = checkAllInteractiveBlocks();
    
    if (passPercentage >= 70) {
      // Pass >= 70%: Complete lesson
      try {
        await apiClient.post(`/user/lessons/${id}/events`, { eventType: 'COMPLETE_LESSON', data: {} });
        setShowResult('success');
      } catch (e) {}
    } else {
      // Under 70%: Show retry loop
      setFailedBlockIds(failed);
      setShowResult('retry');
    }
  }, [id, isTheoryOnly, checkAllInteractiveBlocks]);

  const handleRetry = useCallback(() => {
    // Jump to the first failed block 
    if (failedBlockIds.length > 0) {
      const firstFailedIdx = blocks.findIndex(b => failedBlockIds.includes(b.blockId || ''));
      if (firstFailedIdx >= 0) {
        setCurrentBlockIndex(firstFailedIdx);
      }
    }
    // Clear failed states for retry
    const newStates = { ...interactiveStates };
    for (const fid of failedBlockIds) {
      delete newStates[fid];
    }
    setInteractiveStates(newStates);
    setShowResult(null);
    setFailedBlockIds([]);
  }, [failedBlockIds, blocks, interactiveStates]);

  if (isLoading) return (
    <div className="min-h-screen bg-bg-primary flex items-center justify-center">
      <div className="text-primary text-xl animate-pulse">Loading Lesson...</div>
    </div>
  );
  if (!data || !data.lesson) return (
    <div className="min-h-screen bg-bg-primary flex items-center justify-center">
      <div className="text-red-500 text-xl">Lesson not found.</div>
    </div>
  );

  const { lesson, progress } = data;
  
  if (isCompleted && blocks.length === 0) {
    return (
      <div className="min-h-screen bg-bg-primary flex flex-col items-center justify-center p-6 text-center space-y-6">
        <Trophy size={64} className="text-yellow-400 mx-auto" />
        <h1 className="text-3xl font-bold text-white">100% Hoàn thành!</h1>
        <p className="text-gray-400 max-w-md">Bạn đã trả lời đúng tất cả các câu hỏi trong bài học này. Chúc mừng!</p>
        <button onClick={() => navigate(-1)} className="btn-primary px-8">Quay lại khóa học</button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg-primary text-gray-200 flex flex-col">
       {/* Header */}
       <div className="sticky top-0 z-40 bg-gray-900/90 backdrop-blur-xl border-b border-white/5 px-4 py-3">
          <div className="max-w-4xl mx-auto flex items-center justify-between">
             <div className="flex gap-3 items-center">
                <button onClick={() => navigate(-1)} className="p-2 hover:bg-white/10 rounded-xl transition text-gray-400 hover:text-white">
                   <ArrowLeft size={20} />
                </button>
                <div>
                  <h1 className="text-lg font-bold font-serif text-white leading-tight">{lesson.title}</h1>
                  <span className="text-xs text-gray-500">{currentBlockIndex + 1} / {totalBlocks}</span>
                </div>
             </div>
             <div className="flex items-center gap-3">
                {isCompleted && (
                   <div className="flex items-center gap-1.5 text-success px-3 py-1 bg-success/10 rounded-full text-xs font-bold">
                      <CheckCircle size={14} /> Hoàn thành
                   </div>
                )}
                <button onClick={() => setIsChatOpen(!isChatOpen)} className="flex items-center gap-1.5 border border-primary/40 hover:bg-primary/20 text-primary rounded-full px-3 py-1.5 text-sm transition-all">
                    <Bot size={16} /> AI
                </button>
             </div>
          </div>
       </div>

       {/* Progress Bar */}
       <div className="max-w-4xl mx-auto w-full px-4 pt-4">
          <div className="flex gap-1">
             {blocks.map((b, idx) => {
                const bid = b.blockId || idx.toString();
                const isInteractive = INTERACTIVE_BLOCK_TYPES.includes(b.type);
                const state = interactiveStates[bid];
                let color = 'bg-gray-700'; // unvisited
                if (idx < currentBlockIndex) color = 'bg-gray-500'; // visited
                if (idx === currentBlockIndex) color = 'bg-primary'; // current
                if (isInteractive && state?.passed) color = 'bg-success'; // passed
                if (isInteractive && state && !state.passed) color = 'bg-red-500'; // failed
                return <div key={idx} className={`flex-1 h-1.5 rounded-full transition-all ${color}`} />;
             })}
          </div>
       </div>

       {/* Content Area */}
       <div className="flex-1 max-w-4xl mx-auto w-full px-6 py-8">
          <div className="min-h-[350px]">
              <BlockRenderer 
                  blocks={currentBlock ? [currentBlock] : []} 
                  interactiveStates={interactiveStates}
                  onInteractiveAction={handleInteractiveAction}
              />
          </div>
       </div>

       {/* Bottom Navigation */}
       <div className="sticky bottom-0 bg-gray-900/90 backdrop-blur-xl border-t border-white/5 py-4 px-4">
          <div className="max-w-4xl mx-auto flex items-center justify-between">
             <button 
                onClick={() => setCurrentBlockIndex(i => Math.max(0, i - 1))} 
                disabled={currentBlockIndex === 0}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-gray-700 text-gray-400 hover:text-white hover:border-gray-500 transition-all disabled:opacity-20 disabled:cursor-not-allowed"
             >
                <ArrowLeft size={18} /> Quay lại
             </button>
             
             {currentBlockIndex < totalBlocks - 1 ? (
                 <button 
                   onClick={handleNext}
                   disabled={isCurrentBlockInteractive && !hasAnsweredCurrent}
                   className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-primary text-white font-bold shadow-[0_0_20px_rgba(99,102,241,0.4)] hover:shadow-[0_0_30px_rgba(99,102,241,0.6)] transition-all disabled:opacity-30 disabled:cursor-not-allowed disabled:shadow-none group"
                 >
                    Tiếp theo <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                 </button>
             ) : (
                 <button 
                   onClick={handleFinish}
                   disabled={isCurrentBlockInteractive && !hasAnsweredCurrent}
                   className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-success text-white font-bold shadow-[0_0_20px_rgba(34,197,94,0.4)] hover:shadow-[0_0_30px_rgba(34,197,94,0.6)] hover:scale-105 transition-all disabled:opacity-30 disabled:cursor-not-allowed disabled:shadow-none"
                 >
                    <CheckCircle size={18} /> {isTheoryOnly ? 'Hoàn thành bài học' : 'Nộp bài'}
                 </button>
             )}
          </div>
       </div>

       {/* Success Modal */}
       {showResult === 'success' && (
          <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
             <div className="bg-gray-900 border border-success/30 rounded-3xl p-8 max-w-md w-full text-center space-y-6 shadow-[0_0_60px_rgba(34,197,94,0.3)]">
                <div className="w-20 h-20 rounded-full bg-success/20 flex items-center justify-center mx-auto">
                   <Trophy className="w-10 h-10 text-success" />
                </div>
                <h2 className="text-3xl font-bold text-white font-serif">🎉 Tuyệt vời!</h2>
                <p className="text-gray-400">Bạn đã hoàn thành bài học thành công!</p>
                <button 
                   onClick={() => navigate(-1)} 
                   className="w-full py-3 rounded-xl bg-success text-white font-bold text-lg hover:scale-105 transition-transform shadow-[0_0_20px_rgba(34,197,94,0.4)]"
                >
                   Quay về danh sách
                </button>
             </div>
          </div>
       )}

       {/* Retry Modal */}
       {showResult === 'retry' && (
          <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
             <div className="bg-gray-900 border border-red-500/30 rounded-3xl p-8 max-w-md w-full text-center space-y-6 shadow-[0_0_60px_rgba(239,68,68,0.2)]">
                <div className="w-20 h-20 rounded-full bg-red-500/20 flex items-center justify-center mx-auto">
                   <XCircle className="w-10 h-10 text-red-500" />
                </div>
                <h2 className="text-2xl font-bold text-white font-serif">Chưa hoàn thành!</h2>
                <p className="text-gray-400">
                   Bạn còn <span className="text-red-400 font-bold">{failedBlockIds.length}</span> câu chưa đạt. 
                   Hãy làm lại để hoàn thành bài học nhé!
                </p>
                <button 
                   onClick={handleRetry}
                   className="w-full py-3 rounded-xl bg-primary text-white font-bold text-lg hover:scale-105 transition-transform flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(99,102,241,0.4)]"
                >
                   <RotateCcw size={18} /> Làm lại câu sai
                </button>
             </div>
          </div>
       )}

       {/* AI Chat Panel */}
       <AIChatPanel 
           isOpen={isChatOpen} 
           onClose={() => setIsChatOpen(false)} 
           lessonId={lesson._id}
           activeBlock={currentBlock || undefined}
       />
    </div>
  );
};

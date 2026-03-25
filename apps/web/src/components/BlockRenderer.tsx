import React, { useRef, useEffect, useState } from 'react';
import { ContentBlock } from '@englishup/shared-types';
import { Mic, Square, Loader2, PlayCircle, MessageCircle, Volume2 } from 'lucide-react';
import { apiClient } from '../api/client';

interface BlockRendererProps {
  blocks: ContentBlock[];
  onVideoProgress?: (blockId: string, currentTime: number, percent: number) => void;
  onAudioProgress?: (blockId: string, currentTime: number, percent: number) => void;
  onInteractiveAction?: (blockId: string, payload: any) => void;
  initialVideoTime?: number;
  interactiveStates?: Record<string, any>;
}

export const BlockRenderer: React.FC<BlockRendererProps> = ({ blocks, onVideoProgress, onAudioProgress, onInteractiveAction, initialVideoTime, interactiveStates }) => {
  if (!blocks || blocks.length === 0) return null;

  return (
    <div className="space-y-8">
      {blocks.map((block, index) => {
        const blockId = block.blockId || index.toString();
        switch (block.type) {
          case 'RICH_TEXT':
          case 'READING_PASSAGE':
          case 'GRAMMAR_NOTE':
          case 'WRITING_PROMPT':
          case 'VOCAB_SET':
          case 'TIP_BOX':
          case 'PRONUNCIATION_NOTE':
            return (
              <div 
                key={blockId} 
                className="prose prose-invert prose-lg max-w-none text-gray-300 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: String((block.data as any).text || (block.data as any).content || '') }}
              />
            );
          
          case 'FILE_ATTACHMENT':
            // Assuming image files are passed this way for simplicity right now
            return (
              <div key={blockId} className="my-8 rounded-2xl overflow-hidden border border-white/10 bg-gray-900">
                <img 
                  src={String((block.data as any).url || (block.data as any).mediaUrl || '').startsWith('http') ? String((block.data as any).url || (block.data as any).mediaUrl || '') : `${import.meta.env.VITE_API_URL}${((block.data as any).url || (block.data as any).mediaUrl)}`} 
                  alt="Lesson content"
                  className="w-full h-auto object-cover" 
                />
              </div>
            );

          case 'VIDEO_PLAYER':
            return (
              <div key={blockId} className="my-8 rounded-2xl overflow-hidden shadow-glow border border-primary/20 bg-black aspect-video relative">
                <video 
                  controls
                  className="w-full h-full object-contain"
                  src={String((block.data as any).url || (block.data as any).mediaUrl || '').startsWith('http') ? String((block.data as any).url || (block.data as any).mediaUrl || '') : `${import.meta.env.VITE_API_URL}${((block.data as any).url || (block.data as any).mediaUrl)}`}
                  onLoadedMetadata={(e) => {
                    const video = e.currentTarget;
                    if (initialVideoTime && initialVideoTime > 0) {
                      video.currentTime = initialVideoTime;
                    }
                  }}
                  onTimeUpdate={(e) => {
                    if (onVideoProgress) {
                      const video = e.currentTarget;
                      const percent = (video.currentTime / video.duration) * 100;
                      onVideoProgress(blockId, video.currentTime, percent);
                    }
                  }}
                />
              </div>
            );

          case 'AUDIO_CLIP':
            return (
              <div key={blockId} className="my-6 p-6 rounded-2xl border border-white/10 bg-panel flex flex-col gap-4">
                <div className="font-medium text-gray-300">Audio Track</div>
                <audio 
                  controls
                  className="w-full"
                  src={String((block.data as any).url || (block.data as any).mediaUrl || '').startsWith('http') ? String((block.data as any).url || (block.data as any).mediaUrl || '') : `${import.meta.env.VITE_API_URL}${((block.data as any).url || (block.data as any).mediaUrl)}`}
                  onTimeUpdate={(e) => {
                    if (onAudioProgress) {
                      const audio = e.currentTarget;
                      const percent = (audio.currentTime / audio.duration) * 100;
                      onAudioProgress(blockId, audio.currentTime, percent);
                    }
                  }}
                />
              </div>
            );

          case 'QUIZ':
            return <QuizRenderer key={blockId} block={block} onInteractiveAction={onInteractiveAction} interactiveState={interactiveStates?.[blockId]} />;

          case 'FLASHCARD':
            return <FlashcardRenderer key={blockId} block={block} />;

          case 'FILL_BLANK':
            return <FillBlankRenderer key={blockId} block={block} onInteractiveAction={onInteractiveAction} interactiveState={interactiveStates?.[blockId]} />;

          case 'SPEAKING_PRONUNCIATION':
            return <SpeakingPronunciationRenderer key={blockId} block={block} onInteractiveAction={onInteractiveAction} interactiveState={interactiveStates?.[blockId]} />;

          case 'SPEAKING_ROLEPLAY':
            return <SpeakingRoleplayRenderer key={blockId} block={block} onInteractiveAction={onInteractiveAction} interactiveState={interactiveStates?.[blockId]} />;

          case 'MATCHING_PAIRS':
            return <MatchingPairsRenderer key={blockId} block={block} onInteractiveAction={onInteractiveAction} interactiveState={interactiveStates?.[blockId]} />;

          case 'SENTENCE_ORDERING':
            return <SentenceOrderingRenderer key={blockId} block={block} onInteractiveAction={onInteractiveAction} interactiveState={interactiveStates?.[blockId]} />;

          case 'AUDIO_DICTATION':
            return <AudioDictationRenderer key={blockId} block={block} onInteractiveAction={onInteractiveAction} interactiveState={interactiveStates?.[blockId]} />;

          case 'ERROR_IDENTIFICATION':
            return <ErrorIdentificationRenderer key={blockId} block={block} onInteractiveAction={onInteractiveAction} interactiveState={interactiveStates?.[blockId]} />;

          case 'CATEGORIZATION':
            return <CategorizationRenderer key={blockId} block={block} onInteractiveAction={onInteractiveAction} interactiveState={interactiveStates?.[blockId]} />;

          default:
            return <div key={blockId} className="text-red-500">Unsupported block type: {block.type}</div>;
        }
      })}
    </div>
  );
};

// --- Interactive Renderers ---

const FlashcardRenderer = ({ block }: { block: any }) => {
  const data = block.data || {};
  const cards = data.cards || [];
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  if (cards.length === 0) return null;
  const currentCard = cards[currentIndex];

  const nextCard = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % cards.length);
    }, 150);
  };

  const prevCard = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 < 0 ? cards.length - 1 : prev - 1));
    }, 150);
  };

  return (
    <div className="w-full max-w-2xl mx-auto my-8 space-y-6">
      <div 
        className="relative w-full aspect-[4/3] md:aspect-[3/2] perspective-[1000px] cursor-pointer"
        style={{ perspective: '1000px' }}
        onClick={() => setIsFlipped(!isFlipped)}
      >
        <div 
          className="w-full h-full transition-transform duration-500 relative"
          style={{ transformStyle: 'preserve-3d', transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0)' }}
        >
          {/* Front */}
          <div className="absolute inset-0 bg-gradient-to-br from-panel to-bg-primary border border-border-color rounded-3xl flex flex-col items-center justify-center p-8 text-center shadow-xl" style={{ backfaceVisibility: 'hidden' }}>
             <div className="text-4xl md:text-5xl font-bold text-white mb-4">{currentCard.term}</div>
             {currentCard.pronunciation && <div className="text-primary-light text-lg font-medium">{currentCard.pronunciation}</div>}
             <div className="absolute bottom-6 text-gray-500 text-sm">Tap to flip</div>
          </div>
          {/* Back */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20 rounded-3xl flex flex-col items-center justify-center p-8 text-center shadow-glow" style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}>
             <div className="text-2xl md:text-3xl font-semibold text-white mb-4">{currentCard.meaning}</div>
             {currentCard.example && <div className="text-gray-300 italic text-lg opacity-80 mt-4">"{currentCard.example}"</div>}
             <div className="absolute bottom-6 text-primary/50 text-sm">Tap to flip back</div>
          </div>
        </div>
      </div>
      
      {cards.length > 1 && (
        <div className="flex items-center justify-between px-4">
          <button onClick={prevCard} className="btn-secondary px-6">Previous</button>
          <div className="text-gray-400 font-medium">{currentIndex + 1} / {cards.length}</div>
          <button onClick={nextCard} className="btn-secondary px-6">Next</button>
        </div>
      )}
    </div>
  );
};

const QuizRenderer = ({ block, onInteractiveAction, interactiveState }: { block: any; onInteractiveAction?: any; interactiveState?: any }) => {
  const data = block.data || {};
  const [selectedId, setSelectedId] = useState<string | null>(interactiveState?.selectedId || null);
  const [submitted, setSubmitted] = useState(interactiveState?.submitted || false);
  const [isCorrect, setIsCorrect] = useState(interactiveState?.passed || false);

  useEffect(() => {
    if (interactiveState) {
       setSelectedId(interactiveState.selectedId || null);
       setSubmitted(interactiveState.submitted || false);
       setIsCorrect(interactiveState.passed || false);
    } else {
       // Reset when parent clears the state (retry flow)
       setSelectedId(null);
       setSubmitted(false);
       setIsCorrect(false);
    }
  }, [interactiveState]);

  const handleSubmit = () => {
    if (!selectedId) return;
    const correctOpt = data.options?.find((o: any) => o.isCorrect);
    const correct = correctOpt?.id === selectedId;
    setIsCorrect(correct);
    setSubmitted(true);
    
    if (onInteractiveAction) {
      onInteractiveAction(block.blockId || '', { passed: correct, score: correct ? 100 : 0, selectedId, submitted: true });
    }
  };

  const handleTryAgain = () => {
    setSubmitted(false);
    setSelectedId(null);
    setIsCorrect(false);
    if (onInteractiveAction) {
       onInteractiveAction(block.blockId || '', { passed: false, score: 0, selectedId: null, submitted: false });
    }
  };

  return (
    <div className="my-8 max-w-2xl mx-auto bg-panel border border-border-color rounded-2xl p-6 md:p-8 space-y-6 shadow-xl">
       <h3 className="text-xl md:text-2xl font-bold text-white mb-6 text-center leading-relaxed">
         {data.question}
       </h3>
       
       <div className="space-y-3">
         {(data.options || []).map((opt: any) => {
           let borderClass = 'border-gray-800 hover:border-gray-600 bg-gray-900';
           
           if (submitted) {
             if (opt.isCorrect) {
               borderClass = 'border-success bg-success/10 text-white shadow-[0_0_15px_rgba(16,185,129,0.2)]';
             } else if (opt.id === selectedId) {
               borderClass = 'border-red-500 bg-red-500/10 text-white';
             } else {
               borderClass = 'border-gray-800 bg-gray-900 opacity-50';
             }
           } else if (selectedId === opt.id) {
             borderClass = 'border-primary bg-primary/10 text-white';
           }
           
           return (
             <button
               key={opt.id}
               disabled={submitted}
               onClick={() => setSelectedId(opt.id)}
               className={`w-full text-left px-6 py-4 rounded-xl border-2 transition-all font-medium ${borderClass}`}
             >
               {opt.text}
             </button>
           );
         })}
       </div>
       
       {!submitted ? (
         <button 
           onClick={handleSubmit} 
           disabled={!selectedId}
           className="w-full btn-primary mt-6 shadow-glow disabled:opacity-50"
         >
           Check Answer
         </button>
       ) : (
         <div className={`mt-6 p-4 rounded-xl border ${isCorrect ? 'bg-success/10 border-success/30' : 'bg-red-500/10 border-red-500/30'}`}>
           <div className={`font-bold text-lg mb-2 flex items-center justify-between ${isCorrect ? 'text-success' : 'text-red-400'}`}>
             <span>{isCorrect ? 'Chính xác! 🎉' : 'Chưa đúng rồi. 🤔'}</span>
           </div>
           {data.explanation && (
             <div className="text-gray-300 text-sm leading-relaxed mt-2">{data.explanation}</div>
           )}
            {!isCorrect && (
              <button onClick={handleTryAgain} className="mt-3 text-sm text-primary hover:text-primary-light underline font-medium">
                Thử lại
              </button>
            )}
         </div>
       )}
    </div>
  );
};

const FillBlankRenderer = ({ block, onInteractiveAction, interactiveState }: { block: any, onInteractiveAction?: any, interactiveState?: any }) => {
    const data = block.data || {};
    const text: string = data.text || '';
    
    const parts = text.split(/(\[blank:[^\]]+\])/g);
    
    const [answers, setAnswers] = useState<Record<number, string>>(interactiveState?.answers || {});
    const [submitted, setSubmitted] = useState(interactiveState?.submitted || false);
    const [score, setScore] = useState(interactiveState?.score || 0);

    useEffect(() => {
        if (interactiveState) {
           setAnswers(interactiveState.answers || {});
           setSubmitted(interactiveState.submitted || false);
           setScore(interactiveState.score || 0);
        } else {
           // Reset when parent clears the state (retry flow)
           setAnswers({});
           setSubmitted(false);
           setScore(0);
        }
    }, [interactiveState]);

    const handleTryAgain = () => {
       setSubmitted(false);
       setScore(0);
       setAnswers({});
       if (onInteractiveAction) {
           onInteractiveAction(block.blockId || '', { passed: false, score: 0, answers: {}, submitted: false });
       }
    };

    const handleSubmit = () => {
       let correctCount = 0;
       let totalBlanks = 0;
       
       parts.forEach((part, idx) => {
         if (part.startsWith('[blank:') && part.endsWith(']')) {
             totalBlanks++;
             const expected = part.slice(7, -1).trim().toLowerCase();
             const userAns = (answers[idx] || '').trim().toLowerCase();
             if (userAns === expected) correctCount++;
         }
       });
       
       const passed = correctCount === totalBlanks && totalBlanks > 0;
       const s = totalBlanks > 0 ? (correctCount / totalBlanks) * 100 : 0;
       setScore(s);
       setSubmitted(true);
       
       if (onInteractiveAction) {
           onInteractiveAction(block.blockId || '', { passed, score: s, answers, submitted: true });
       }
    };

    return (
      <div className="my-8 max-w-2xl mx-auto bg-panel border border-border-color rounded-2xl p-6 md:p-8 space-y-6 shadow-xl">
         <div className="text-xl md:text-2xl font-medium text-white leading-loose text-center">
            {parts.map((part, idx) => {
                if (part.startsWith('[blank:') && part.endsWith(']')) {
                    const expected = part.slice(7, -1).trim();
                    const isCorrect = (answers[idx] || '').trim().toLowerCase() === expected.toLowerCase();
                    return (
                        <span key={idx} className="inline-block mx-2">
                           <input 
                              type="text"
                              disabled={submitted}
                              className={`bg-gray-900 border-b-2 outline-none px-2 py-1 min-w-[70px] text-center font-bold font-mono transition-colors ${
                                submitted 
                                  ? isCorrect ? 'border-success text-success' : 'border-red-500 text-red-500' 
                                  : 'border-primary text-primary focus:border-accent'
                              }`}
                              value={answers[idx] || ''}
                              onChange={(e) => setAnswers({...answers, [idx]: e.target.value})}
                           />
                           {submitted && !isCorrect && <span className="text-xs text-primary-light ml-2 font-sans font-normal opacity-80">({expected})</span>}
                        </span>
                    );
                }
                return <span key={idx} dangerouslySetInnerHTML={{ __html: part.replace(/\n/g, '<br/>') }} />;
            })}
         </div>
         
         {!submitted ? (
            <button 
              onClick={handleSubmit} 
              className="w-full btn-primary mt-8 shadow-glow"
            >
              Verify Missing Words
            </button>
         ) : (
            <div className={`mt-6 p-4 rounded-xl border flex flex-col gap-3 font-bold text-lg ${score === 100 ? 'bg-success/10 border-success/30 text-success' : 'bg-warning/10 border-warning/30 text-warning'}`}>
               <div className="flex items-center justify-between">
                 <span>Điểm của bạn: {score.toFixed(0)}%</span>
               </div>
               {score < 100 && (
                 <button onClick={handleTryAgain} className="text-sm text-primary hover:text-primary-light underline font-medium text-left">
                   Thử lại
                 </button>
               )}
            </div>
         )}
      </div>
    );
};

const AudioWaveform = ({ stream }: { stream: MediaStream | null }) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const animFrameRef = useRef<number>(0);
    const analyserRef = useRef<AnalyserNode | null>(null);

    useEffect(() => {
        if (!stream || !canvasRef.current) return;
        const audioCtx = new AudioContext();
        const source = audioCtx.createMediaStreamSource(stream);
        const analyser = audioCtx.createAnalyser();
        analyser.fftSize = 128;
        source.connect(analyser);
        analyserRef.current = analyser;

        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d')!;
        const bufferLength = analyser.frequencyBinCount;
        const dataArray = new Uint8Array(bufferLength);

        const draw = () => {
            animFrameRef.current = requestAnimationFrame(draw);
            analyser.getByteFrequencyData(dataArray);
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            const barWidth = (canvas.width / bufferLength) * 1.5;
            const centerY = canvas.height / 2;
            
            for (let i = 0; i < bufferLength; i++) {
                const barHeight = (dataArray[i] / 255) * centerY;
                const x = i * (barWidth + 2);
                const hue = 0; // red
                ctx.fillStyle = `hsla(${hue}, 80%, 60%, ${0.3 + (dataArray[i] / 255) * 0.7})`;
                ctx.fillRect(x, centerY - barHeight, barWidth, barHeight);
                ctx.fillRect(x, centerY, barWidth, barHeight);
            }
        };
        draw();

        return () => {
            cancelAnimationFrame(animFrameRef.current);
            audioCtx.close();
        };
    }, [stream]);

    return <canvas ref={canvasRef} width={300} height={80} className="w-full max-w-[300px] h-[80px] mx-auto rounded-xl" />;
};

const SpeakingPronunciationRenderer = ({ block, onInteractiveAction, interactiveState }: { block: any, onInteractiveAction?: any, interactiveState?: any }) => {
    const data = block.data || {};
    const [isRecording, setIsRecording] = useState(false);
    const [isEvaluating, setIsEvaluating] = useState(false);
    const [score, setScore] = useState<number | null>(interactiveState?.score || null);
    const [feedback, setFeedback] = useState<string | null>(interactiveState?.feedback || null);
    const [activeStream, setActiveStream] = useState<MediaStream | null>(null);
    
    const mediaRecorderRef = useRef<MediaRecorder | null>(null);
    const chunksRef = useRef<BlobPart[]>([]);

    useEffect(() => {
        if (interactiveState) {
           setScore(interactiveState.score ?? null);
           setFeedback(interactiveState.feedback || null);
        }
    }, [interactiveState]);

    const startRecording = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            setActiveStream(stream);
            mediaRecorderRef.current = new MediaRecorder(stream);
            chunksRef.current = [];
            
            mediaRecorderRef.current.ondataavailable = (e) => {
                if (e.data.size > 0) chunksRef.current.push(e.data);
            };
            
            mediaRecorderRef.current.onstop = async () => {
                const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
                await submitAudio(blob);
            };
            
            mediaRecorderRef.current.start();
            setIsRecording(true);
        } catch (err) {
            alert('Cannot access microphone. Please grant permission.');
        }
    };

    const stopRecording = () => {
        if (mediaRecorderRef.current && isRecording) {
            mediaRecorderRef.current.stop();
            mediaRecorderRef.current.stream.getTracks().forEach(t => t.stop());
            setIsRecording(false);
            setActiveStream(null);
            setIsEvaluating(true);
        }
    };

    const submitAudio = async (blob: Blob) => {
        const reader = new FileReader();
        reader.readAsDataURL(blob);
        reader.onloadend = async () => {
            try {
                const base64data = (reader.result as string).split(',')[1];
                const res = await apiClient.post('/user/speaking/pronounce', {
                    audioBase64: base64data,
                    mimeType: blob.type || 'audio/webm',
                    targetText: data.text,
                    prompt: data.prompt
                });
                
                const returnScore = (res.data as any)?.score || 0;
                setScore(returnScore);
                setFeedback((res.data as any)?.feedback || (returnScore >= (data.passScore||70) ? data.feedbackPass : data.feedbackFail));
                
                if (onInteractiveAction) {
                    onInteractiveAction(block.blockId || '', { 
                        passed: returnScore >= (data.passScore || 70), 
                        score: returnScore, 
                        feedback: (res.data as any)?.feedback 
                    });
                }
            } catch (err: any) {
                alert('Không thể chấm điểm: ' + err.message);
            } finally {
                setIsEvaluating(false);
            }
        };
    };

    const passed = score !== null && score >= (data.passScore || 70);

    return (
        <div className="my-8 max-w-2xl mx-auto bg-panel border border-border-color rounded-2xl p-6 md:p-8 space-y-6 shadow-xl text-center">
            <h3 className="text-gray-400 uppercase tracking-widest text-xs mb-2 font-bold">Speaking Challenge</h3>
            <div className="text-2xl md:text-3xl font-semibold text-white leading-relaxed my-6 font-serif">
                "{data.text}"
            </div>
            
            {/* Audio Waveform */}
            {isRecording && activeStream && (
                <div className="py-2">
                    <AudioWaveform stream={activeStream} />
                </div>
            )}

            <div className="flex justify-center">
                {!isRecording ? (
                    <button 
                        onClick={startRecording}
                        disabled={isEvaluating}
                        className="w-20 h-20 rounded-full bg-red-500/10 border-2 border-red-500 flex items-center justify-center text-red-500 hover:bg-red-500 hover:text-white transition-all hover:scale-105 disabled:opacity-50"
                    >
                        {isEvaluating ? <Loader2 className="w-8 h-8 animate-spin" /> : <Mic className="w-8 h-8" />}
                    </button>
                ) : (
                    <button 
                        onClick={stopRecording}
                        className="w-20 h-20 rounded-full bg-red-500 animate-pulse flex items-center justify-center text-white shadow-[0_0_30px_rgba(239,68,68,0.7)]"
                    >
                        <Square className="w-6 h-6 fill-current" />
                    </button>
                )}
            </div>
            {isRecording && <div className="text-red-400 font-medium text-sm animate-pulse">Đang nghe giọng nói...</div>}
            
            {score !== null && !isEvaluating && (
                <div className={`mt-6 p-5 rounded-xl border-2 text-left bg-gray-900 ${passed ? 'border-success text-success' : 'border-red-500 text-red-400'}`}>
                    <div className="flex items-center justify-between mb-2">
                        <span className="font-bold text-lg">{passed ? 'Tuyệt vời!' : 'Chưa đạt!'}</span>
                        <span className="font-bold text-xl">{score}/100</span>
                    </div>
                    <div className="text-sm text-gray-300">
                        {feedback}
                    </div>
                </div>
            )}
        </div>
    );
};

const SpeakingRoleplayRenderer = ({ block, onInteractiveAction, interactiveState }: { block: any, onInteractiveAction?: any, interactiveState?: any }) => {
    const data = block.data || {};
    const [isStarted, setIsStarted] = useState(false);
    const [history, setHistory] = useState<any[]>(interactiveState?.history || []);
    const [isProcessing, setIsProcessing] = useState(false);
    const [isRecording, setIsRecording] = useState(false);
    const [score, setScore] = useState<number | null>(interactiveState?.score || null);
    const [activeStream, setActiveStream] = useState<MediaStream | null>(null);
    const mediaRecorderRef = useRef<MediaRecorder | null>(null);
    const chunksRef = useRef<BlobPart[]>([]);

    const speakText = (text: string) => {
        if ('speechSynthesis' in window) {
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.lang = 'en-US';
            window.speechSynthesis.speak(utterance);
        }
    };

    const startRoleplay = async () => {
        setIsProcessing(true);
        try {
            const res = await apiClient.post('/user/speaking/roleplay/start', {
                scenarioPrompt: data.scenarioPrompt
            });
            const firstLine = (res.data as any)?.text || "Hello! Let's start.";
            setHistory([{ role: 'bot', content: firstLine }]);
            setIsStarted(true);
            speakText(firstLine);
        } catch (err: any) {
            alert('Lỗi khởi tạo: ' + err.message);
        } finally {
            setIsProcessing(false);
        }
    };

    const startRecording = async () => {
        window.speechSynthesis.cancel();
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            setActiveStream(stream);
            mediaRecorderRef.current = new MediaRecorder(stream);
            chunksRef.current = [];
            
            mediaRecorderRef.current.ondataavailable = (e) => {
                if (e.data.size > 0) chunksRef.current.push(e.data);
            };
            
            mediaRecorderRef.current.onstop = async () => {
                const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
                await submitTurn(blob);
            };
            
            mediaRecorderRef.current.start();
            setIsRecording(true);
        } catch (err) {
            alert('Cannot access microphone.');
        }
    };

    const stopRecording = () => {
        if (mediaRecorderRef.current && isRecording) {
            mediaRecorderRef.current.stop();
            mediaRecorderRef.current.stream.getTracks().forEach(t => t.stop());
            setIsRecording(false);
            setActiveStream(null);
            setIsProcessing(true);
        }
    };

    const submitTurn = async (blob: Blob) => {
        const reader = new FileReader();
        reader.readAsDataURL(blob);
        reader.onloadend = async () => {
            try {
                const base64data = (reader.result as string).split(',')[1];
                
                const newHistory = [...history, { role: 'user', content: '(Audio Message)' }];
                setHistory(newHistory);

                const res = await apiClient.post('/user/speaking/roleplay/turn', {
                    audioBase64: base64data,
                    mimeType: blob.type || 'audio/webm',
                    history: newHistory,
                    scenarioPrompt: data.scenarioPrompt
                });
                
                const botReply = (res.data as any)?.text || "I see.";
                setHistory([...newHistory, { role: 'bot', content: botReply }]);
                speakText(botReply);

            } catch (err: any) {
                alert('Lỗi phản hồi: ' + err.message);
            } finally {
                setIsProcessing(false);
            }
        };
    };

    const evaluateRoleplay = async () => {
        setIsProcessing(true);
        try {
            const res = await apiClient.post('/user/speaking/roleplay/evaluate', {
                transcript: history,
                passCondition: data.passCondition
            });
            
            const returnScore = (res.data as any)?.score || 0;
            setScore(returnScore);
            
            if (onInteractiveAction) {
                onInteractiveAction(block.blockId || '', { 
                    passed: returnScore >= (data.passScore || 70), 
                    score: returnScore, 
                    history,
                    feedback: (res.data as any)?.feedback 
                });
            }
        } catch (err: any) {
            alert('Lỗi tính điểm: ' + err.message);
        } finally {
            setIsProcessing(false);
        }
    };

    const passed = score !== null && score >= (data.passScore || 70);

    return (
        <div className="my-8 max-w-2xl mx-auto bg-gray-900 border border-indigo-500/20 rounded-2xl p-6 md:p-8 space-y-6 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 to-purple-500" />
            
            <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center p-3 bg-indigo-500/20 text-indigo-400 rounded-full mb-4">
                    <MessageCircle className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-white font-serif">{data.title}</h3>
                <p className="text-sm text-gray-400 mt-2">AI Face-to-Face Roleplay</p>
            </div>

            {!isStarted ? (
                <div className="text-center">
                    <button 
                        onClick={startRoleplay}
                        disabled={isProcessing}
                        className="btn-primary py-4 px-10 text-lg shadow-glow flex items-center justify-center gap-2 mx-auto disabled:opacity-50"
                    >
                        {isProcessing ? <Loader2 className="w-5 h-5 animate-spin" /> : <PlayCircle className="w-5 h-5" />}
                        Bắt đầu gọi
                    </button>
                </div>
            ) : (
                <div className="space-y-6">
                    <div className="bg-black/40 border border-white/5 rounded-xl h-[300px] overflow-y-auto p-4 space-y-4 flex flex-col">
                        {history.map((msg, idx) => (
                            <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${msg.role === 'user' ? 'bg-indigo-600 text-white rounded-tr-none' : 'bg-gray-800 text-gray-200 border border-gray-700 rounded-tl-none flex items-start gap-2'}`}>
                                    {msg.role === 'bot' && <Volume2 className="w-4 h-4 mt-0.5 opacity-50 shrink-0" />}
                                    <span>{msg.content}</span>
                                </div>
                            </div>
                        ))}
                    </div>

                    {score === null ? (
                        <div className="flex items-center justify-between gap-4">
                            {!isRecording ? (
                                <button 
                                    onMouseDown={startRecording}
                                    onMouseUp={stopRecording}
                                    onTouchStart={startRecording}
                                    onTouchEnd={stopRecording}
                                    disabled={isProcessing}
                                    className="flex-1 bg-gray-800 hover:bg-gray-700 active:bg-indigo-600 active:border-indigo-500 border border-gray-700 rounded-xl py-4 flex items-center justify-center gap-2 transition-all font-bold text-gray-300 disabled:opacity-50 select-none"
                                >
                                    {isProcessing ? <Loader2 className="w-5 h-5 animate-spin" /> : <Mic className="w-5 h-5" />}
                                    Nhấn giữ để nói
                                </button>
                            ) : (
                                <div className="flex-1 bg-indigo-600 border border-indigo-500 rounded-xl py-4 flex flex-col items-center justify-center gap-2 transition-all font-bold text-white">
                                    <div className="flex items-center gap-2 animate-pulse">
                                        <Square className="w-4 h-4 fill-current" /> Đang thu âm...
                                    </div>
                                    {activeStream && <AudioWaveform stream={activeStream} />}
                                </div>
                            )}
                            
                            <button 
                                onClick={evaluateRoleplay}
                                disabled={isProcessing || history.length < 3 || isRecording}
                                className="btn-secondary whitespace-nowrap border border-gray-700 hover:border-red-500 hover:text-red-400 disabled:opacity-30"
                            >
                                Kết thúc cuộc gọi
                            </button>
                        </div>
                    ) : (
                        <div className={`mt-8 p-5 rounded-xl border-2 text-center bg-gray-900 ${passed ? 'border-success text-success' : 'border-red-500 text-red-400'}`}>
                            <div className="font-bold text-3xl mb-2">{score}%</div>
                            <div className="text-lg font-bold mb-4">{passed ? 'Pass!' : 'Failed'}</div>
                            <p className="text-sm text-gray-300">Detailed feedback sent to evaluation panel.</p>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

// ----------------------------------------------------
// NEW INTERACTIVE RENDERS
// ----------------------------------------------------

const MatchingPairsRenderer = ({ block, onInteractiveAction, interactiveState }: any) => {
  const data = block.data || {};
  const pairs = data.pairs || [];
  
  const [leftItems, setLeftItems] = useState<{id: string, text: string}[]>([]);
  const [rightItems, setRightItems] = useState<{id: string, text: string}[]>([]);
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [selectedRight, setSelectedRight] = useState<string | null>(null);
  const [matchedPairs, setMatchedPairs] = useState<string[]>([]);
  const [wrongMatch, setWrongMatch] = useState<boolean>(false);

  useEffect(() => {
    // Shuffle logic
    const l = pairs.map((p: any) => ({ id: p.id, text: p.left })).sort(() => Math.random() - 0.5);
    const r = pairs.map((p: any) => ({ id: p.id, text: p.right })).sort(() => Math.random() - 0.5);
    setLeftItems(l);
    setRightItems(r);
  }, [pairs]);

  useEffect(() => {
    if (selectedLeft && selectedRight) {
      const isMatch = pairs.find((p: any) => p.id === selectedLeft && p.id === selectedRight);
      if (isMatch) {
         setMatchedPairs(prev => [...prev, selectedLeft]);
         setSelectedLeft(null);
         setSelectedRight(null);
         if (matchedPairs.length + 1 === pairs.length && onInteractiveAction) {
            onInteractiveAction(block.blockId, { isCorrect: true, score: 100 });
         }
      } else {
         setWrongMatch(true);
         setTimeout(() => {
            setWrongMatch(false);
            setSelectedLeft(null);
            setSelectedRight(null);
         }, 800);
      }
    }
  }, [selectedLeft, selectedRight, pairs, matchedPairs.length, onInteractiveAction, block.blockId]);

  if (pairs.length === 0) return null;

  return (
    <div className="my-8 space-y-4">
      <div className="font-bold text-gray-200">Matching Pairs: Nối từ với nghĩa</div>
      <div className="grid grid-cols-2 gap-8">
        <div className="space-y-3">
          {leftItems.map((item) => {
            const isMatched = matchedPairs.includes(item.id);
            const isSelected = selectedLeft === item.id;
            return (
              <button 
                key={`left-${item.id}`} 
                onClick={() => !isMatched && setSelectedLeft(item.id)}
                disabled={isMatched}
                className={`w-full p-4 rounded-xl border text-center transition-all ${isMatched ? 'opacity-30 border-gray-800 bg-gray-900 cursor-not-allowed' : isSelected ? 'border-primary bg-primary/20 text-white' : 'border-gray-700 hover:border-gray-500 bg-panel text-gray-300'} ${isSelected && wrongMatch ? 'border-red-500 bg-red-500/20' : ''}`}
              >
                {item.text}
              </button>
            )
          })}
        </div>
        <div className="space-y-3">
          {rightItems.map((item) => {
            const isMatched = matchedPairs.includes(item.id);
            const isSelected = selectedRight === item.id;
            return (
              <button 
                key={`right-${item.id}`} 
                onClick={() => !isMatched && setSelectedRight(item.id)}
                disabled={isMatched}
                className={`w-full p-4 rounded-xl border text-center transition-all ${isMatched ? 'opacity-30 border-gray-800 bg-gray-900 cursor-not-allowed' : isSelected ? 'border-primary bg-primary/20 text-white' : 'border-gray-700 hover:border-gray-500 bg-panel text-gray-300'} ${isSelected && wrongMatch ? 'border-red-500 bg-red-500/20' : ''}`}
              >
                {item.text}
              </button>
            )
          })}
        </div>
      </div>
      {matchedPairs.length === pairs.length && (
         <div className="text-success font-medium text-center mt-4">Tất cả các cặp đã được ghép chính xác!</div>
      )}
    </div>
  );
};

const SentenceOrderingRenderer = ({ block, onInteractiveAction, interactiveState }: any) => {
  const correctSentence = block.data?.correctSentence || '';
  const [words, setWords] = useState<string[]>([]);
  const [selectedWords, setSelectedWords] = useState<string[]>([]);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  useEffect(() => {
     if (correctSentence) {
        // Simple shuffler: split by space, remove punctuation for matching if needed, but let's keep it exact
        const arr = correctSentence.split(' ').filter(Boolean);
        setWords(arr.sort(() => Math.random() - 0.5));
     }
  }, [correctSentence]);

  const handleSelect = (word: string, index: number) => {
     setSelectedWords(prev => [...prev, word]);
     setWords(prev => prev.filter((_, i) => i !== index));
  };

  const handleDeselect = (word: string, index: number) => {
     setWords(prev => [...prev, word]);
     setSelectedWords(prev => prev.filter((_, i) => i !== index));
  };

  const checkAnswer = () => {
     const currentStr = selectedWords.join(' ');
     if (currentStr.trim() === correctSentence.trim()) {
        setIsCorrect(true);
        if (onInteractiveAction) onInteractiveAction(block.blockId, { isCorrect: true, score: 100 });
     } else {
        setIsCorrect(false);
        if (onInteractiveAction) onInteractiveAction(block.blockId, { isCorrect: false, score: 0 });
     }
  };

  return (
    <div className="my-8 space-y-6 bg-panel p-6 rounded-2xl border border-white/10">
      <div className="font-bold text-gray-200">Sắp xếp các từ thành câu đúng:</div>
      
      <div className="min-h-[60px] p-4 border-b-2 border-dashed border-gray-700 flex flex-wrap gap-2 items-center">
         {selectedWords.length === 0 && <span className="text-gray-600 text-sm">Bấm vào các từ bên dưới...</span>}
         {selectedWords.map((w, i) => (
            <button key={`sel-${i}`} onClick={() => handleDeselect(w, i)} className="px-3 py-1.5 bg-gray-800 text-white rounded-lg hover:bg-red-500/20 border border-gray-700 transition-colors">
               {w}
            </button>
         ))}
      </div>

      <div className="flex flex-wrap gap-2">
         {words.map((w, i) => (
            <button key={`word-${i}`} onClick={() => handleSelect(w, i)} className="px-3 py-1.5 bg-gray-900 border border-gray-700 rounded-lg hover:border-primary text-gray-300 hover:text-white transition-colors">
               {w}
            </button>
         ))}
      </div>

      <div className="flex justify-between items-center">
         <button onClick={checkAnswer} className="btn-primary" disabled={words.length > 0}>Kiểm tra</button>
         {isCorrect === true && <div className="text-success font-medium">Chính xác! {block.data?.explanation && <span className="text-sm text-gray-400 block">{block.data.explanation}</span>}</div>}
         {isCorrect === false && <div className="text-red-400 font-medium">Chưa chính xác, hãy thử lại!</div>}
         {(interactiveState?.isCorrect === false || isCorrect === false) && (
            <button onClick={() => { setWords(correctSentence.split(' ').sort(() => Math.random() - 0.5)); setSelectedWords([]); setIsCorrect(null); }} className="text-primary text-sm hover:underline">Làm lại</button>
         )}
      </div>
    </div>
  );
};

const AudioDictationRenderer = ({ block, onInteractiveAction, interactiveState }: any) => {
   const { correctText, ttsText, audioUrl } = block.data || {};
   const [val, setVal] = useState('');
   const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

   const playAudio = () => {
      if (audioUrl) {
         new Audio(String(audioUrl).startsWith('http') ? audioUrl : `${import.meta.env.VITE_API_URL}${audioUrl}`).play();
      } else {
         const utter = new SpeechSynthesisUtterance(ttsText || correctText);
         utter.lang = 'en-US';
         window.speechSynthesis.speak(utter);
      }
   };

   const checkDictation = () => {
      // Basic normalization
      const normInput = val.toLowerCase().replace(/[^a-z0-9 ]/g, '').trim();
      const normCorrect = (correctText || '').toLowerCase().replace(/[^a-z0-9 ]/g, '').trim();
      const pass = normInput === normCorrect;
      setIsCorrect(pass);
      if (onInteractiveAction) onInteractiveAction(block.blockId, { isCorrect: pass, score: pass ? 100 : 0 });
   };

   return (
      <div className="my-8 p-6 rounded-2xl bg-panel border-white/10 border space-y-4">
         <div className="font-bold text-gray-200">Nghe chép chính tả:</div>
         <button onClick={playAudio} className="w-16 h-16 rounded-full bg-primary/20 text-primary flex items-center justify-center hover:bg-primary/30 transition-colors mx-auto block mb-6">
            <Volume2 size={32} />
         </button>
         <textarea 
            className="input-field w-full min-h-[100px] text-lg text-center"
            placeholder="Gõ lại những gì bạn nghe được..."
            value={val}
            onChange={(e) => setVal(e.target.value)}
         />
         <div className="flex justify-between items-center mt-4">
            <button onClick={checkDictation} className="btn-primary">Kiểm tra</button>
            {isCorrect === true && <span className="text-success font-medium">Chính xác!</span>}
            {isCorrect === false && <span className="text-red-400 font-medium">Chưa đúng, vui lòng nghe lại và sửa lỗi!</span>}
         </div>
      </div>
   );
};

const ErrorIdentificationRenderer = ({ block, onInteractiveAction, interactiveState }: any) => {
   const parts = block.data?.parts || [];
   const [selectedPartId, setSelectedPartId] = useState<string | null>(null);
   const [correction, setCorrection] = useState('');
   const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

   const checkAnswer = () => {
      const selectedPart = parts.find((p: any) => p.id === selectedPartId);
      if (!selectedPart) return;

      if (!selectedPart.isError) {
         setIsCorrect(false);
         if (onInteractiveAction) onInteractiveAction(block.blockId, { isCorrect: false });
         return;
      }
      
      // If no correction string is required, just clicking error is enough
      if (!selectedPart.correction) {
         setIsCorrect(true);
         if (onInteractiveAction) onInteractiveAction(block.blockId, { isCorrect: true, score: 100 });
         return;
      }

      // Check correction matches
      if (correction.trim().toLowerCase() === selectedPart.correction.trim().toLowerCase()) {
         setIsCorrect(true);
         if (onInteractiveAction) onInteractiveAction(block.blockId, { isCorrect: true, score: 100 });
      } else {
         setIsCorrect(false);
         if (onInteractiveAction) onInteractiveAction(block.blockId, { isCorrect: false });
      }
   };

   return (
      <div className="my-8 bg-panel p-6 rounded-2xl border border-white/10 space-y-6">
         <div className="font-bold text-gray-200">Tìm lỗi sai trong câu:</div>
         <div className="flex flex-wrap gap-2 text-lg items-center">
            {parts.map((p: any) => {
               if (!p.isInteractive) {
                  return <span key={p.id} className="text-gray-300">{p.text}</span>;
               }
               const isSel = selectedPartId === p.id;
               return (
                  <button 
                     key={p.id} 
                     onClick={() => { setSelectedPartId(p.id); setIsCorrect(null); }}
                     className={`px-2 py-1 border-b-2 font-medium transition-colors ${isSel ? 'border-primary text-primary' : 'border-gray-500 text-gray-400 hover:text-white hover:border-white cursor-pointer'} `}
                  >
                     {p.text}
                  </button>
               )
            })}
         </div>

         {selectedPartId && parts.find((p: any) => p.id === selectedPartId)?.correction && (
            <div className="mt-4 fade-in">
               <div className="text-sm text-gray-400 mb-2">Vui lòng nhập từ đúng để sửa lỗi:</div>
               <input 
                  className="input-field max-w-sm"
                  placeholder="Sửa thành..."
                  value={correction}
                  onChange={(e) => setCorrection(e.target.value)}
               />
            </div>
         )}
         
         {selectedPartId && (
            <div className="mt-6 flex items-center gap-4">
               <button onClick={checkAnswer} className="btn-primary px-8">Chốt đáp án</button>
               {isCorrect === true && <span className="text-success font-medium">Tuyệt vời! Bạn đã tìm và sửa đúng lỗi.</span>}
               {isCorrect === false && <span className="text-red-400 font-medium">Rất tiếc, chưa chính xác. Cùng thử lại nhé!</span>}
            </div>
         )}
      </div>
   );
};

const CategorizationRenderer = ({ block, onInteractiveAction, interactiveState }: any) => {
   const { categories = [], items = [] } = block.data || {};
   const [placements, setPlacements] = useState<Record<string, string>>({}); // itemId -> categoryId
   
   const [pendingItem, setPendingItem] = useState<any>(null); // For click-based placement (mobile friendly)

   const itemsLeft = items.filter((it: any) => !placements[it.id]);

   const handlePlace = (catId: string) => {
      if (pendingItem) {
         const newPlacements = {...placements, [pendingItem.id]: catId};
         setPlacements(newPlacements);
         setPendingItem(null);
         
         // Auto-check on finish
         if (Object.keys(newPlacements).length === items.length) {
            checkAll(newPlacements);
         }
      }
   };

   const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

   const checkAll = (currentPlacements: Record<string, string>) => {
      let isAllCorrect = true;
      for (const item of items) {
         if (currentPlacements[item.id] !== item.categoryId) {
            isAllCorrect = false;
            break;
         }
      }
      setIsCorrect(isAllCorrect);
      if (onInteractiveAction) onInteractiveAction(block.blockId, { isCorrect: isAllCorrect, score: isAllCorrect ? 100 : 0 });
   };

   return (
      <div className="my-8 space-y-6 bg-panel p-6 rounded-2xl border border-white/10">
         <div className="font-bold text-gray-200">Phân loại từ vựng:</div>
         
         {/* Unplaced pool */}
         <div className="flex justify-center flex-wrap gap-3 pb-6 border-b border-gray-800 min-h-[80px]">
            {itemsLeft.length === 0 && <span className="text-gray-600 text-sm mt-2">Hoàn tất! Hệ thống đang kiểm tra...</span>}
            {itemsLeft.map((item: any) => (
               <button 
                  key={item.id} 
                  onClick={() => setPendingItem(pendingItem?.id === item.id ? null : item)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors border ${pendingItem?.id === item.id ? 'bg-primary border-primary text-white shadow-lg shadow-primary/20 scale-105' : 'bg-gray-800 border-gray-700 text-gray-300 hover:border-gray-500'}`}
               >
                  {item.text}
               </button>
            ))}
         </div>

         {/* Categories */}
         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {categories.map((cat: any) => {
               const placedItems = items.filter((it: any) => placements[it.id] === cat.id);
               return (
                  <div 
                     key={cat.id} 
                     onClick={() => pendingItem && handlePlace(cat.id)}
                     className={`p-4 rounded-xl border border-dashed text-center min-h-[120px] transition-colors ${pendingItem ? 'border-primary/50 bg-primary/5 cursor-pointer hover:bg-primary/10' : 'border-gray-700 bg-gray-900/50'}`}
                  >
                     <div className="font-bold text-gray-400 uppercase tracking-widest text-xs mb-4">{cat.name}</div>
                     <div className="flex flex-wrap justify-center gap-2">
                        {placedItems.map((pi: any) => (
                           <div key={`p-${pi.id}`} className="px-3 py-1 bg-gray-800 border border-gray-600 rounded-lg text-sm flex items-center gap-2 text-white">
                              {pi.text}
                              <button onClick={(e) => { e.stopPropagation(); const n = {...placements}; delete n[pi.id]; setPlacements(n); setIsCorrect(null); }} className="text-gray-500 hover:text-red-400">&times;</button>
                           </div>
                        ))}
                     </div>
                  </div>
               )
            })}
         </div>

         {isCorrect === true && <div className="p-3 rounded-lg bg-success/20 border border-success/30 text-success font-medium text-center">Rất tuyệt vời! Bạn đã phân loại chính xác hoàn toàn.</div>}
         {isCorrect === false && <div className="p-3 rounded-lg bg-red-500/20 border border-red-500/30 text-red-400 font-medium text-center">Một số từ đang ở sai nhóm, hãy xem lại nhé.</div>}
      </div>
   );
};

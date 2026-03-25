import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Lesson, LessonStatus, LessonType, BlockType } from '@englishup/shared-types';
import { apiClient } from '../../api/client';
import { ArrowLeft, Save, Plus, FileText, Image as ImageIcon, Video, Headphones, Trash2, GripVertical, HelpCircle, Layers, Edit3, Mic, MessageCircle, Link2, AlignLeft, AlertTriangle, ListChecks } from 'lucide-react';

export const AdminLessonEditor = () => {
  const { lessonId } = useParams<{ lessonId: string }>();
  const navigate = useNavigate();
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    const fetchLesson = async () => {
      try {
        const res = await apiClient.get<Lesson>(`/admin/lessons/${lessonId}`);
        if (res.success) {
          setLesson(res.data);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };
    if (lessonId) fetchLesson();
  }, [lessonId]);

  const handleSave = async () => {
    if (!lesson) return;
    setIsSaving(true);
    try {
      await apiClient.patch(`/admin/lessons/${lessonId}`, {
        title: lesson.title,
        status: lesson.status,
        type: lesson.type,
        blocks: lesson.blocks
      });
      alert('Lesson saved successfully');
    } catch (err) {
      alert('Failed to save lesson');
    } finally {
      setIsSaving(false);
    }
  };

  const addBlock = (type: BlockType) => {
    if (!lesson) return;
    
    let defaultData: any = {};
    if (type === BlockType.RICH_TEXT) defaultData = { text: '' };
    else if (type === BlockType.FILE_ATTACHMENT) defaultData = { url: '', caption: '' };
    else if (type === BlockType.QUIZ) defaultData = { question: '', options: [{ id: crypto.randomUUID(), text: '', isCorrect: true }], explanation: '' };
    else if (type === BlockType.FLASHCARD) defaultData = { cards: [{ id: crypto.randomUUID(), term: '', meaning: '', pronunciation: '', example: '' }] };
    else if (type === BlockType.FILL_BLANK) defaultData = { text: '' };
    else if (type === BlockType.SPEAKING_PRONUNCIATION) defaultData = { text: '', prompt: 'Bạn là chuyên gia ngôn ngữ học. Hãy đánh giá phát âm của học viên.', passScore: 70, feedbackPass: 'Excellent pronunciation!', feedbackFail: 'Please try again and speak more clearly.' };
    else if (type === BlockType.SPEAKING_ROLEPLAY) defaultData = { title: '', scenarioPrompt: '', passCondition: '', passScore: 70 };
    else defaultData = { url: '' };
    
    const newBlock = {
      blockId: crypto.randomUUID(),
      type,
      data: defaultData,
      orderIndex: (lesson.blocks?.length || 0) + 1
    };
    setLesson({ ...lesson, blocks: [...(lesson.blocks || []), newBlock as any] });
  };

  const updateBlock = (index: number, newData: any) => {
    if (!lesson || !lesson.blocks) return;
    const newBlocks = [...lesson.blocks];
    newBlocks[index].data = { ...newBlocks[index].data, ...newData };
    setLesson({ ...lesson, blocks: newBlocks });
  };

  const removeBlock = (index: number) => {
    if (!lesson || !lesson.blocks) return;
    const newBlocks = [...lesson.blocks];
    newBlocks.splice(index, 1);
    setLesson({ ...lesson, blocks: newBlocks });
  };

  if (isLoading) return <div className="p-12 text-center text-primary">Loading editor...</div>;
  if (!lesson) return <div className="p-12 text-center text-red-500">Lesson not found</div>;

  return (
    <div className="max-w-4xl mx-auto pb-32">
      <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-800">
        <div className="flex gap-4 items-center">
          <button 
            onClick={() => navigate(-1)}
            className="p-2 bg-gray-800 hover:bg-gray-700 rounded-lg text-gray-400 hover:text-white transition"
          >
            <ArrowLeft size={20} />
          </button>
          <div>
            <h1 className="text-2xl font-bold">{lesson.title}</h1>
            <div className="flex items-center gap-3 mt-1 text-sm text-gray-400">
              <span className="uppercase text-xs font-semibold px-2 py-0.5 rounded bg-gray-800 text-gray-300 border border-gray-700">{lesson.type}</span>
              <select
                className={`bg-gray-800 border border-gray-700 rounded px-2 py-0.5 text-xs font-medium outline-none cursor-pointer hover:border-gray-600 transition-colors ${
                  lesson.status === LessonStatus.PUBLISHED ? 'text-emerald-400' : 'text-amber-400'
                }`}
                value={lesson.status}
                onChange={(e) => setLesson({ ...lesson, status: e.target.value as LessonStatus })}
              >
                {Object.values(LessonStatus).map(status => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
        
        <button 
          onClick={handleSave}
          disabled={isSaving}
          className="btn-primary flex items-center gap-2"
        >
          {isSaving ? <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-b-2 border-white"></div> : <Save size={18} />}
          Save Content
        </button>
      </div>

      <div className="space-y-6">
        {(!lesson.blocks || lesson.blocks.length === 0) ? (
          <div className="p-12 text-center text-gray-500 card border-dashed">
            No content blocks yet. Add your first block below.
          </div>
        ) : (
          lesson.blocks.map((block, i) => (
            <div key={i} className="card p-0 border border-gray-800 group relative">
              <div className="absolute left-0 top-0 bottom-0 w-8 bg-gray-900 border-r border-gray-800 flex items-center justify-center text-gray-600 rounded-l-xl cursor-grab opacity-50 hover:opacity-100">
                <GripVertical size={16} />
              </div>
              <div className="pl-12 pr-4 py-4 flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-gray-800 flex items-center justify-center text-primary shrink-0">
                  {block.type === BlockType.RICH_TEXT && <FileText size={18} />}
                  {block.type === BlockType.FILE_ATTACHMENT && <ImageIcon size={18} />}
                  {block.type === BlockType.VIDEO_PLAYER && <Video size={18} />}
                  {block.type === BlockType.AUDIO_CLIP && <Headphones size={18} />}
                  {block.type === BlockType.QUIZ && <HelpCircle size={18} className="text-blue-400" />}
                  {block.type === BlockType.FLASHCARD && <Layers size={18} className="text-orange-400" />}
                  {block.type === BlockType.FILL_BLANK && <Edit3 size={18} className="text-pink-400" />}
                  {block.type === BlockType.SPEAKING_PRONUNCIATION && <Mic size={18} className="text-red-400" />}
                  {block.type === BlockType.SPEAKING_ROLEPLAY && <MessageCircle size={18} className="text-indigo-400" />}
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-center mb-3">
                    <h4 className="text-sm font-bold text-gray-300 uppercase tracking-wider">{block.type} BLOCK</h4>
                    <button onClick={() => removeBlock(i)} className="text-gray-500 hover:text-red-400 transition-colors p-1">
                      <Trash2 size={16} />
                    </button>
                  </div>
                  
                  {block.type === BlockType.RICH_TEXT && (
                    <textarea 
                      className="input-field w-full min-h-[100px]"
                      placeholder="Write your rich text content here... (HTML supported theoretically)"
                      value={(block.data as any).text || ''}
                      onChange={(e) => updateBlock(i, { text: e.target.value })}
                    />
                  )}

                  {block.type === BlockType.FILE_ATTACHMENT && (
                    <div className="space-y-3">
                      <input 
                        className="input-field w-full"
                        placeholder="Image URL (e.g. /uploads/image1.png)"
                        value={(block.data as any).url || ''}
                        onChange={(e) => updateBlock(i, { url: e.target.value })}
                      />
                      <input 
                        className="input-field w-full"
                        placeholder="Caption (optional)"
                        value={(block.data as any).caption || ''}
                        onChange={(e) => updateBlock(i, { caption: e.target.value })}
                      />
                    </div>
                  )}

                  {(block.type === BlockType.VIDEO_PLAYER || block.type === BlockType.AUDIO_CLIP) && (
                    <input 
                      className="input-field w-full"
                      placeholder="Media URL"
                      value={(block.data as any).url || ''}
                      onChange={(e) => updateBlock(i, { url: e.target.value })}
                    />
                  )}

                  {block.type === BlockType.QUIZ && (
                    <div className="space-y-4">
                      <input 
                        className="input-field w-full font-bold"
                        placeholder="Quiz Question"
                        value={(block.data as any).question || ''}
                        onChange={(e) => updateBlock(i, { question: e.target.value })}
                      />
                      <div className="space-y-2 pl-4 border-l-2 border-gray-700">
                        {((block.data as any).options || []).map((opt: any, optIdx: number) => (
                          <div key={opt.id} className="flex items-center gap-3">
                            <input 
                              type="radio" 
                              name={`quiz-${block.blockId}`}
                              checked={opt.isCorrect} 
                              onChange={() => {
                                const newOpts = [...(block.data as any).options];
                                newOpts.forEach(o => o.isCorrect = false);
                                newOpts[optIdx].isCorrect = true;
                                updateBlock(i, { options: newOpts });
                              }}
                              className="w-4 h-4 text-primary bg-gray-900 border-gray-700 cursor-pointer"
                            />
                            <input 
                              className="input-field flex-1 text-sm py-1.5"
                              placeholder="Option text"
                              value={opt.text}
                              onChange={(e) => {
                                const newOpts = [...(block.data as any).options];
                                newOpts[optIdx].text = e.target.value;
                                updateBlock(i, { options: newOpts });
                              }}
                            />
                            <button onClick={() => {
                              const newOpts = [...(block.data as any).options];
                              newOpts.splice(optIdx, 1);
                              updateBlock(i, { options: newOpts });
                            }} className="text-gray-500 hover:text-red-400 p-2"><Trash2 size={14}/></button>
                          </div>
                        ))}
                        <button 
                          onClick={() => {
                            const newOpts = [...((block.data as any).options || [])];
                            newOpts.push({ id: crypto.randomUUID(), text: '', isCorrect: newOpts.length === 0 });
                            updateBlock(i, { options: newOpts });
                          }}
                          className="text-xs text-primary hover:text-primary-light flex items-center gap-1 mt-2"
                        >
                          <Plus size={14} /> Add Option
                        </button>
                      </div>
                      <input 
                        className="input-field w-full text-sm"
                        placeholder="Explanation (shown after answering, optional)"
                        value={(block.data as any).explanation || ''}
                        onChange={(e) => updateBlock(i, { explanation: e.target.value })}
                      />
                    </div>
                  )}

                  {block.type === BlockType.FLASHCARD && (
                    <div className="space-y-4">
                      <div className="text-sm font-semibold text-gray-400">Flashcard Deck</div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {((block.data as any).cards || []).map((card: any, cardIdx: number) => (
                          <div key={card.id} className="bg-gray-900 p-4 rounded-xl border border-gray-800 space-y-3 relative group">
                            <button onClick={() => {
                              const newCards = [...(block.data as any).cards];
                              newCards.splice(cardIdx, 1);
                              updateBlock(i, { cards: newCards });
                            }} className="absolute top-2 right-2 text-gray-500 hover:text-red-400 p-1 opacity-0 group-hover:opacity-100 transition">
                              <Trash2 size={14}/>
                            </button>
                            <input className="input-field w-full text-sm font-bold placeholder-gray-600" placeholder="Term (e.g. Apple)" value={card.term || ''} onChange={(e) => {
                              const newCards = [...(block.data as any).cards];
                              newCards[cardIdx].term = e.target.value;
                              updateBlock(i, { cards: newCards });
                            }}/>
                            <input className="input-field w-full text-sm placeholder-gray-600" placeholder="Pronunciation (e.g. /ˈæp.əl/)" value={card.pronunciation || ''} onChange={(e) => {
                              const newCards = [...(block.data as any).cards];
                              newCards[cardIdx].pronunciation = e.target.value;
                              updateBlock(i, { cards: newCards });
                            }}/>
                            <textarea className="input-field w-full text-sm min-h-[60px] placeholder-gray-600" placeholder="Meaning" value={card.meaning || ''} onChange={(e) => {
                              const newCards = [...(block.data as any).cards];
                              newCards[cardIdx].meaning = e.target.value;
                              updateBlock(i, { cards: newCards });
                            }}/>
                            <input className="input-field w-full text-sm italic placeholder-gray-600" placeholder="Example sentence" value={card.example || ''} onChange={(e) => {
                              const newCards = [...(block.data as any).cards];
                              newCards[cardIdx].example = e.target.value;
                              updateBlock(i, { cards: newCards });
                            }}/>
                          </div>
                        ))}
                      </div>
                      <button 
                          onClick={() => {
                            const newCards = [...((block.data as any).cards || [])];
                            newCards.push({ id: crypto.randomUUID(), term: '', meaning: '', pronunciation: '', example: '' });
                            updateBlock(i, { cards: newCards });
                          }}
                          className="btn-secondary w-full border-dashed border-gray-700 text-gray-400 hover:text-white justify-center"
                        >
                          <Plus size={16} /> Add Card
                      </button>
                    </div>
                  )}

                  {block.type === BlockType.FILL_BLANK && (
                    <div className="space-y-2">
                       <div className="text-xs text-gray-400 mb-2">Use <code className="text-primary bg-primary/10 px-1 rounded">[blank:answer]</code> to create a fill-in-the-blank input. Example: <code className="text-white">I [blank:am] happy.</code></div>
                       <textarea 
                          className="input-field w-full min-h-[80px] leading-relaxed text-sm"
                          placeholder="Type your sentence here..."
                          value={(block.data as any).text || ''}
                          onChange={(e) => updateBlock(i, { text: e.target.value })}
                        />
                    </div>
                  )}

                  {block.type === BlockType.SPEAKING_PRONUNCIATION && (
                    <div className="space-y-4">
                      <div className="text-sm font-semibold text-gray-400 mb-2">Speaking Pronunciation setup</div>
                      <textarea 
                        className="input-field w-full min-h-[80px]"
                        placeholder="Text for the user to read..."
                        value={(block.data as any).text || ''}
                        onChange={(e) => updateBlock(i, { text: e.target.value })}
                      />
                      <input 
                        className="input-field w-full text-sm"
                        placeholder="Teacher Prompt (optional)"
                        value={(block.data as any).prompt || ''}
                        onChange={(e) => updateBlock(i, { prompt: e.target.value })}
                      />
                      <div className="flex gap-4">
                        <div className="flex-1">
                           <label className="text-xs text-gray-400 mb-1 block">Pass Score (%)</label>
                           <input type="number" className="input-field w-full text-sm" value={(block.data as any).passScore || 70} onChange={(e) => updateBlock(i, { passScore: Number(e.target.value) })} />
                        </div>
                      </div>
                      <div className="flex gap-4">
                         <div className="flex-1">
                           <input className="input-field w-full text-sm placeholder-green-500/50 block" placeholder="Pass message" value={(block.data as any).feedbackPass || ''} onChange={(e) => updateBlock(i, { feedbackPass: e.target.value })} />
                         </div>
                         <div className="flex-1">
                           <input className="input-field w-full text-sm placeholder-red-500/50 block" placeholder="Fail message" value={(block.data as any).feedbackFail || ''} onChange={(e) => updateBlock(i, { feedbackFail: e.target.value })} />
                         </div>
                      </div>
                    </div>
                  )}

                  {block.type === BlockType.SPEAKING_ROLEPLAY && (
                    <div className="space-y-4">
                      <div className="text-sm font-semibold text-gray-400 mb-2">Face-to-Face Roleplay Setup</div>
                      <input 
                        className="input-field w-full font-bold text-lg"
                        placeholder="Roleplay Title (e.g. Visa Interview)"
                        value={(block.data as any).title || ''}
                        onChange={(e) => updateBlock(i, { title: e.target.value })}
                      />
                      <textarea 
                        className="input-field w-full min-h-[100px]"
                        placeholder="Scenario & AI System Prompt (e.g. You are an immigration officer...)"
                        value={(block.data as any).scenarioPrompt || ''}
                        onChange={(e) => updateBlock(i, { scenarioPrompt: e.target.value })}
                      />
                      <textarea 
                        className="input-field w-full min-h-[60px]"
                        placeholder="Pass Condition / Goal (e.g. User must answer 3 questions fluently without major grammar errors)"
                        value={(block.data as any).passCondition || ''}
                        onChange={(e) => updateBlock(i, { passCondition: e.target.value })}
                      />
                      <div className="flex-1 max-w-[200px]">
                         <label className="text-xs text-gray-400 mb-1 block">Minimum Pass Score (%)</label>
                         <input type="number" className="input-field w-full text-sm" value={(block.data as any).passScore || 70} onChange={(e) => updateBlock(i, { passScore: Number(e.target.value) })} />
                      </div>
                    </div>
                  )}

                  {block.type === BlockType.MATCHING_PAIRS && (
                    <div className="space-y-4">
                      <div className="text-sm font-semibold text-gray-400">Matching Pairs Deck</div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {((block.data as any).pairs || []).map((pair: any, pairIdx: number) => (
                          <div key={pair.id} className="bg-gray-900 p-4 rounded-xl border border-gray-800 space-y-3 relative group">
                            <button onClick={() => {
                              const newPairs = [...(block.data as any).pairs];
                              newPairs.splice(pairIdx, 1);
                              updateBlock(i, { pairs: newPairs });
                            }} className="absolute top-2 right-2 text-gray-500 hover:text-red-400 p-1 opacity-0 group-hover:opacity-100 transition">
                              <Trash2 size={14}/>
                            </button>
                            <input className="input-field w-full text-sm font-bold placeholder-gray-600" placeholder="Left Term (e.g. Apple)" value={pair.left || ''} onChange={(e) => {
                              const newPairs = [...(block.data as any).pairs];
                              newPairs[pairIdx].left = e.target.value;
                              updateBlock(i, { pairs: newPairs });
                            }}/>
                            <input className="input-field w-full text-sm placeholder-gray-600" placeholder="Right Term (e.g. Quả táo)" value={pair.right || ''} onChange={(e) => {
                              const newPairs = [...(block.data as any).pairs];
                              newPairs[pairIdx].right = e.target.value;
                              updateBlock(i, { pairs: newPairs });
                            }}/>
                          </div>
                        ))}
                      </div>
                      <button 
                          onClick={() => {
                            const newPairs = [...((block.data as any).pairs || [])];
                            newPairs.push({ id: crypto.randomUUID(), left: '', right: '' });
                            updateBlock(i, { pairs: newPairs });
                          }}
                          className="btn-secondary w-full border-dashed border-gray-700 text-gray-400 hover:text-white justify-center"
                        >
                          <Plus size={16} /> Add Pair
                      </button>
                    </div>
                  )}

                  {block.type === BlockType.SENTENCE_ORDERING && (
                    <div className="space-y-3">
                      <div className="text-sm font-semibold text-gray-400">Sentence Ordering</div>
                      <input 
                        className="input-field w-full font-bold"
                        placeholder="Correct Sentence (e.g. I usually study English on Sunday.)"
                        value={(block.data as any).correctSentence || ''}
                        onChange={(e) => updateBlock(i, { correctSentence: e.target.value })}
                      />
                      <input 
                        className="input-field w-full text-sm"
                        placeholder="Explanation (Optional)"
                        value={(block.data as any).explanation || ''}
                        onChange={(e) => updateBlock(i, { explanation: e.target.value })}
                      />
                    </div>
                  )}

                  {block.type === BlockType.AUDIO_DICTATION && (
                    <div className="space-y-3">
                      <div className="text-sm font-semibold text-gray-400">Audio Dictation</div>
                      <input 
                        className="input-field w-full font-bold"
                        placeholder="Correct Text (What the user must type)"
                        value={(block.data as any).correctText || ''}
                        onChange={(e) => updateBlock(i, { correctText: e.target.value })}
                      />
                      <input 
                        className="input-field w-full text-sm"
                        placeholder="TTS Text (Fallback: if empty, will read Correct Text)"
                        value={(block.data as any).ttsText || ''}
                        onChange={(e) => updateBlock(i, { ttsText: e.target.value })}
                      />
                      <input 
                        className="input-field w-full text-sm"
                        placeholder="Audio File URL (Optional, overrides TTS)"
                        value={(block.data as any).audioUrl || ''}
                        onChange={(e) => updateBlock(i, { audioUrl: e.target.value })}
                      />
                    </div>
                  )}

                  {block.type === BlockType.ERROR_IDENTIFICATION && (
                    <div className="space-y-4">
                      <div className="text-sm font-semibold text-gray-400">Error Identification</div>
                      <div className="text-xs text-gray-500 mb-2">Build the sentence parts. Mark which parts are interactive (clickable) and which one is the error.</div>
                      
                      <div className="space-y-2 border-l-2 border-gray-700 pl-4">
                        {((block.data as any).parts || []).map((part: any, partIdx: number) => (
                          <div key={part.id} className="flex flex-wrap items-center gap-3 bg-gray-900/50 p-3 rounded-lg border border-gray-800">
                            <input 
                              className="input-field flex-1 text-sm py-1.5 min-w-[150px] font-bold"
                              placeholder="Text / Word Part"
                              value={part.text || ''}
                              onChange={(e) => {
                                const newParts = [...(block.data as any).parts];
                                newParts[partIdx].text = e.target.value;
                                updateBlock(i, { parts: newParts });
                              }}
                            />
                            <label className="flex items-center gap-2 text-xs text-gray-400 cursor-pointer">
                              <input 
                                type="checkbox" 
                                checked={part.isInteractive || false}
                                onChange={(e) => {
                                  const newParts = [...(block.data as any).parts];
                                  newParts[partIdx].isInteractive = e.target.checked;
                                  if (!e.target.checked) newParts[partIdx].isError = false;
                                  updateBlock(i, { parts: newParts });
                                }}
                                className="w-3.5 h-3.5 rounded bg-gray-800 cursor-pointer text-primary"
                              /> Clickable
                            </label>
                            <label className={`flex items-center gap-2 text-xs ${part.isInteractive ? 'text-red-400 cursor-pointer' : 'text-gray-600'}`}>
                              <input 
                                type="checkbox" 
                                checked={part.isError || false}
                                onChange={(e) => {
                                  const newParts = [...(block.data as any).parts];
                                  newParts[partIdx].isError = e.target.checked;
                                  updateBlock(i, { parts: newParts });
                                }}
                                className="w-3.5 h-3.5 rounded bg-gray-800 cursor-pointer text-red-500"
                                disabled={!part.isInteractive}
                              /> Is Error target
                            </label>
                            {part.isError && (
                              <input 
                                className="input-field flex-1 text-sm py-1.5 min-w-[150px] border-red-500 focus:border-red-400"
                                placeholder="Correction (Optional)"
                                value={part.correction || ''}
                                onChange={(e) => {
                                  const newParts = [...(block.data as any).parts];
                                  newParts[partIdx].correction = e.target.value;
                                  updateBlock(i, { parts: newParts });
                                }}
                              />
                            )}
                            <button onClick={() => {
                              const newParts = [...(block.data as any).parts];
                              newParts.splice(partIdx, 1);
                              updateBlock(i, { parts: newParts });
                            }} className="text-gray-500 hover:text-red-400 p-1"><Trash2 size={16}/></button>
                          </div>
                        ))}
                      </div>
                      <button 
                          onClick={() => {
                            const newParts = [...((block.data as any).parts || [])];
                            newParts.push({ id: crypto.randomUUID(), text: '', isInteractive: false, isError: false, correction: '' });
                            updateBlock(i, { parts: newParts });
                          }}
                          className="btn-secondary w-full border-dashed border-gray-700 text-gray-400 hover:text-white justify-center"
                        >
                          <Plus size={16} /> Add Sentence Part
                      </button>
                    </div>
                  )}

                  {block.type === BlockType.CATEGORIZATION && (
                    <div className="space-y-6">
                      <div className="text-sm font-semibold text-gray-400">Categorization</div>
                      
                      <div>
                         <div className="text-xs text-gray-400 uppercase tracking-wider mb-2">Categories (Buckets)</div>
                         <div className="grid grid-cols-2 gap-3 mb-2">
                           {((block.data as any).categories || []).map((cat: any, catIdx: number) => (
                              <div key={cat.id} className="flex gap-2">
                                 <input className="input-field text-sm flex-1 font-bold bg-gray-900" placeholder="Category Name" value={cat.name || ''} onChange={(e) => {
                                    const newCats = [...(block.data as any).categories];
                                    newCats[catIdx].name = e.target.value;
                                    updateBlock(i, { categories: newCats });
                                 }}/>
                                 <button onClick={() => {
                                    const newCats = [...(block.data as any).categories];
                                    newCats.splice(catIdx, 1);
                                    updateBlock(i, { categories: newCats });
                                 }} className="text-gray-500 hover:text-red-400"><Trash2 size={16}/></button>
                              </div>
                           ))}
                         </div>
                         <button onClick={() => {
                            const newCats = [...((block.data as any).categories || [])];
                            newCats.push({ id: crypto.randomUUID(), name: '' });
                            updateBlock(i, { categories: newCats });
                         }} className="text-xs text-primary flex items-center gap-1"><Plus size={14}/> Add Category</button>
                      </div>

                      <div>
                         <div className="text-xs text-gray-400 uppercase tracking-wider mb-2">Items to Sort</div>
                         <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-2">
                           {((block.data as any).items || []).map((item: any, itemIdx: number) => (
                              <div key={item.id} className="flex gap-2 items-center bg-gray-900 border border-gray-800 p-2 rounded-lg">
                                 <input className="input-field text-sm flex-1" placeholder="Item text (e.g. Cat)" value={item.text || ''} onChange={(e) => {
                                    const newItems = [...(block.data as any).items];
                                    newItems[itemIdx].text = e.target.value;
                                    updateBlock(i, { items: newItems });
                                 }}/>
                                 <select 
                                   className="bg-gray-800 text-sm text-gray-200 border border-gray-700 rounded-md py-1.5 px-2 outline-none focus:border-primary cursor-pointer"
                                   value={item.categoryId || ''}
                                   onChange={(e) => {
                                      const newItems = [...(block.data as any).items];
                                      newItems[itemIdx].categoryId = e.target.value;
                                      updateBlock(i, { items: newItems });
                                   }}
                                 >
                                   <option value="" disabled>Select Target</option>
                                   {((block.data as any).categories || []).map((cat: any) => (
                                      <option key={cat.id} value={cat.id}>{cat.name || 'Unnamed'}</option>
                                   ))}
                                 </select>
                                 <button onClick={() => {
                                    const newItems = [...(block.data as any).items];
                                    newItems.splice(itemIdx, 1);
                                    updateBlock(i, { items: newItems });
                                 }} className="text-gray-500 hover:text-red-400 p-1"><Trash2 size={16}/></button>
                              </div>
                           ))}
                         </div>
                         <button onClick={() => {
                            const newItems = [...((block.data as any).items || [])];
                            newItems.push({ id: crypto.randomUUID(), text: '', categoryId: '' });
                            updateBlock(i, { items: newItems });
                         }} className="text-xs text-primary flex items-center gap-1"><Plus size={14}/> Add Item to Sort</button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="mt-8">
        <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4 text-center">Add New Block</h3>
        <div className="flex flex-wrap justify-center gap-3">
          <button onClick={() => addBlock(BlockType.RICH_TEXT)} className="btn-secondary flex items-center gap-2 border border-gray-700 hover:border-primary">
            <FileText size={16} className="text-primary" /> Text
          </button>
          <button onClick={() => addBlock(BlockType.FILE_ATTACHMENT)} className="btn-secondary flex items-center gap-2 border border-gray-700 hover:border-accent">
            <ImageIcon size={16} className="text-accent" /> Image
          </button>
          <button onClick={() => addBlock(BlockType.AUDIO_CLIP)} className="btn-secondary flex items-center gap-2 border border-gray-700 title-emerald:text-emerald-400">
            <Headphones size={16} className="text-emerald-400" /> Audio
          </button>
          <button onClick={() => addBlock(BlockType.VIDEO_PLAYER)} className="btn-secondary flex items-center gap-2 border border-gray-700 text-purple-400">
            <Video size={16} className="text-purple-400" /> Video
          </button>
          <button onClick={() => addBlock(BlockType.QUIZ)} className="btn-secondary flex items-center gap-2 border border-gray-700 text-blue-400">
            <HelpCircle size={16} className="text-blue-400" /> Quiz
          </button>
          <button onClick={() => addBlock(BlockType.FLASHCARD)} className="btn-secondary flex items-center gap-2 border border-gray-700 text-orange-400">
            <Layers size={16} className="text-orange-400" /> Flashcards
          </button>
          <button onClick={() => addBlock(BlockType.FILL_BLANK)} className="btn-secondary flex items-center gap-2 border border-gray-700 text-pink-400">
            <Edit3 size={16} className="text-pink-400" /> Fill Blank
          </button>
          <button onClick={() => addBlock(BlockType.SPEAKING_PRONUNCIATION)} className="btn-secondary flex items-center gap-2 border border-gray-700 text-red-400">
            <Mic size={16} className="text-red-400" /> Pronunciation
          </button>
          <button onClick={() => addBlock(BlockType.SPEAKING_ROLEPLAY)} className="btn-secondary flex items-center gap-2 border border-gray-700 text-indigo-400">
            <MessageCircle size={16} className="text-indigo-400" /> Roleplay
          </button>
          
          <div className="w-full text-center text-xs text-gray-500 mt-2 mb-1">NEW INTERACTIVE EXERCISES</div>
          
          <button onClick={() => addBlock(BlockType.MATCHING_PAIRS)} className="btn-secondary flex items-center gap-2 border border-gray-700 text-teal-400">
            <Link2 size={16} className="text-teal-400" /> Matching Pairs
          </button>
          <button onClick={() => addBlock(BlockType.SENTENCE_ORDERING)} className="btn-secondary flex items-center gap-2 border border-gray-700 text-cyan-400">
            <AlignLeft size={16} className="text-cyan-400" /> Sentence Ordering
          </button>
          <button onClick={() => addBlock(BlockType.AUDIO_DICTATION)} className="btn-secondary flex items-center gap-2 border border-gray-700 text-lime-400">
            <Headphones size={16} className="text-lime-400" /> Dictation
          </button>
          <button onClick={() => addBlock(BlockType.ERROR_IDENTIFICATION)} className="btn-secondary flex items-center gap-2 border border-gray-700 text-rose-400">
            <AlertTriangle size={16} className="text-rose-400" /> Error ID
          </button>
          <button onClick={() => addBlock(BlockType.CATEGORIZATION)} className="btn-secondary flex items-center gap-2 border border-gray-700 text-amber-400">
            <ListChecks size={16} className="text-amber-400" /> Categorization
          </button>
        </div>
      </div>
    </div>
  );
};

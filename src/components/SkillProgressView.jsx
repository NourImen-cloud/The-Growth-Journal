import React, { useState, useRef, useEffect } from 'react';
import { 
  Sparkles, 
  Mic, 
  PenTool, 
  Headphones, 
  Languages, 
  Plus, 
  CheckCircle2, 
  Volume2, 
  Play, 
  RotateCw, 
  Eye, 
  Heart, 
  Trash2, 
  ExternalLink, 
  X,
  Square,
  Upload,
  RotateCcw,
  FileAudio
} from 'lucide-react';
import { useJournal } from '../context/JournalContext';
import { CuteRibbonBow, LavenderVase, Paperclip } from './AestheticDecorations';
import { playSoftPop, playCelebrationChime } from '../utils/audio';
import { firePastelConfetti } from '../utils/confetti';

export default function SkillProgressView() {
  const { 
    data, 
    toggleFlashcardMastered, 
    addFlashcard, 
    deleteFlashcard,
    addSpeakingLog, 
    deleteSpeakingLog,
    speakingAudioMap,
    addWritingEssay, 
    deleteWritingEssay,
    addPodcastLog, 
    deletePodcastLog 
  } = useJournal();

  const VOCAB_PAGE_SIZE = 6;
  const [activeTab, setActiveTab] = useState('vocabulary'); // vocabulary, speaking, writing, listening
  const [flippedCards, setFlippedCards] = useState({});
  const [visibleVocabCount, setVisibleVocabCount] = useState(VOCAB_PAGE_SIZE);

  // Modals state
  const [showAddVocabModal, setShowAddVocabModal] = useState(false);
  const [showAddSpeakingModal, setShowAddSpeakingModal] = useState(false);
  const [showAddWritingModal, setShowAddWritingModal] = useState(false);
  const [showAddPodcastModal, setShowAddPodcastModal] = useState(false);

  // Forms
  const [newWord, setNewWord] = useState('');
  const [newDef, setNewDef] = useState('');
  const [newEx, setNewEx] = useState('');
  const [newSpeakingTitle, setNewSpeakingTitle] = useState('');
  const [newSpeakingNotes, setNewSpeakingNotes] = useState('');
  const [newSpeakingDuration, setNewSpeakingDuration] = useState('04:00');
  const [newEssayTitle, setNewEssayTitle] = useState('');
  const [newEssayText, setNewEssayText] = useState('');
  const [newPodcastTitle, setNewPodcastTitle] = useState('');
  const [newPodcastTakeaway, setNewPodcastTakeaway] = useState('');
  const [newPodcastUrl, setNewPodcastUrl] = useState('');

  // Audio Recording & Upload state
  const [isRecording, setIsRecording] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [audioDataUrl, setAudioDataUrl] = useState(null);
  const mediaRecorderRef = useRef(null);
  const streamRef = useRef(null);
  const timerRef = useRef(null);
  const secondsRef = useRef(0);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  const englishData = data.skillsData.english;

  const toggleFlip = (id) => {
    playSoftPop();
    setFlippedCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      const chunks = [];

      mediaRecorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) chunks.push(e.data);
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(chunks, { type: 'audio/webm' });
        const reader = new FileReader();
        reader.onloadend = () => {
          setAudioDataUrl(reader.result);
        };
        reader.readAsDataURL(blob);

        const totalSecs = secondsRef.current;
        const mins = Math.floor(totalSecs / 60);
        const secs = totalSecs % 60;
        setNewSpeakingDuration(`${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`);
      };

      mediaRecorder.start();
      setIsRecording(true);
      setRecordingSeconds(0);
      secondsRef.current = 0;

      if (timerRef.current) clearInterval(timerRef.current);
      timerRef.current = setInterval(() => {
        secondsRef.current += 1;
        setRecordingSeconds(secondsRef.current);
      }, 1000);
    } catch (err) {
      console.error('Microphone access error:', err);
      alert('Could not access microphone. Please allow microphone permissions in your browser or upload an audio file instead.');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setIsRecording(false);
  };

  const handleAudioFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setAudioDataUrl(reader.result);
      setNewSpeakingDuration('Audio Clip');
      if (!newSpeakingTitle) {
        setNewSpeakingTitle(file.name.replace(/\.[^/.]+$/, ''));
      }
    };
    reader.readAsDataURL(file);
  };

  const resetAudio = () => {
    if (isRecording) {
      stopRecording();
    }
    setAudioDataUrl(null);
    setRecordingSeconds(0);
    secondsRef.current = 0;
  };

  const handleCloseSpeakingModal = () => {
    if (isRecording) {
      stopRecording();
    }
    resetAudio();
    setNewSpeakingTitle('');
    setNewSpeakingNotes('');
    setNewSpeakingDuration('04:00');
    setShowAddSpeakingModal(false);
  };

  const handleAddSpeaking = (e) => {
    e.preventDefault();
    if (!newSpeakingTitle) return;
    addSpeakingLog({
      title: newSpeakingTitle,
      notes: newSpeakingNotes || 'Practiced clear vocal delivery and rhythm.',
      duration: newSpeakingDuration || (recordingSeconds > 0 ? `${Math.floor(recordingSeconds / 60)}:${String(recordingSeconds % 60).padStart(2, '0')}` : '02:00'),
      audioUrl: audioDataUrl || null,
    });
    handleCloseSpeakingModal();
  };

  const handleAddWriting = (e) => {
    e.preventDefault();
    if (!newEssayTitle || !newEssayText) return;
    const words = newEssayText.trim().split(/\s+/).length;
    addWritingEssay({
      title: newEssayTitle,
      words: words,
      excerpt: newEssayText.slice(0, 180) + '...',
    });
    setNewEssayTitle('');
    setNewEssayText('');
    setShowAddWritingModal(false);
  };

  const handleAddPodcast = (e) => {
    e.preventDefault();
    if (!newPodcastTitle) return;
    addPodcastLog({
      title: newPodcastTitle,
      host: 'Featured Host',
      duration: '35 min',
      keyTakeaway: newPodcastTakeaway || 'Gained insightful perspective on continuous improvement.',
      url: newPodcastUrl.trim(),
    });
    setNewPodcastTitle('');
    setNewPodcastTakeaway('');
    setNewPodcastUrl('');
    setShowAddPodcastModal(false);
  };

  const handleAddVocab = (e) => {
    e.preventDefault();
    if (!newWord.trim() || !newDef.trim()) return;
    playCelebrationChime();
    addFlashcard({
      word: newWord.trim(),
      phonetic: '',
      definition: newDef.trim(),
      example: newEx.trim(),
      category: 'Personal',
    });
    setNewWord('');
    setNewDef('');
    setNewEx('');
    setShowAddVocabModal(false);
  };

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-300">
      {/* Header Banner */}
      <div className="relative bg-white/95 rounded-3xl p-6 border border-[#EADCF0] shadow-soft-card overflow-hidden">
        <div className="washi-tape washi-tape-purple"></div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-2">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs text-[#8F7D99]">
                4 Focus Disciplines
              </span>
            </div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-[#473450] font-title">
              Deep Practice & Artifacts
            </h2>
            <p className="text-xs md:text-sm text-[#6C5677] mt-1">
              "Mastery is not an overnight leap; it is the compound interest of everyday curiosity."
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-sm font-handwriting text-[#7E22CE] bg-[#FAF5FD] border border-[#EADBEE] px-3.5 py-1.5 rounded-2xl">
              Speaking • Writing • Listening • Vocabulary
            </span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-[#EBDCF2] pb-1 overflow-x-auto">
        {[
          { id: 'vocabulary', label: 'Vocabulary & Flashcards', icon: Languages, count: englishData.vocabulary.length },
          { id: 'speaking', label: 'Speaking Recordings', icon: Mic, count: englishData.speaking.length },
          { id: 'writing', label: 'Submitted Essays', icon: PenTool, count: englishData.writing.length },
          { id: 'listening', label: 'Completed Podcasts', icon: Headphones, count: englishData.listening.length },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => {
                playSoftPop();
                setActiveTab(tab.id);
              }}
              className={`
                px-4 py-2.5 rounded-2xl text-xs md:text-sm font-semibold transition-all flex items-center gap-2 shrink-0
                ${isActive
                  ? 'bg-[#B185DB] text-white shadow-md shadow-purple-300/40 translate-y-[-1px]'
                  : 'bg-white text-[#6E5677] border border-[#E9DDF0] hover:bg-[#F6EFFB]'}
              `}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
              <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${isActive ? 'bg-white/20 text-white' : 'bg-purple-100 text-purple-700'}`}>
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: VOCABULARY FLASHCARDS */}
      {activeTab === 'vocabulary' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-xs text-[#7A6686]">
              Click any card to flip and reveal the definition. Mark as mastered to build your lexicon! ♡
            </p>
            <button
              onClick={() => setShowAddVocabModal(true)}
              className="px-3.5 py-1.5 rounded-xl text-xs font-semibold text-white bg-[#A855F7] hover:bg-[#9333EA] flex items-center gap-1.5 shadow-xs"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>New Expression</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {englishData.vocabulary.slice(0, visibleVocabCount).map((card) => {
              const isFlipped = !!flippedCards[card.id];
              return (
                <div
                  key={card.id}
                  className={`
                    relative min-h-[190px] rounded-3xl p-5 border cursor-pointer transition-all duration-300 shadow-soft-card flex flex-col justify-between
                    ${card.mastered 
                      ? 'bg-[#F9F5FC] border-[#E5D7EE]' 
                      : 'bg-white border-[#EADCF0] hover:shadow-cozy-hover'}
                  `}
                  onClick={() => toggleFlip(card.id)}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#A855F7] bg-[#F5EEFB] px-2 py-0.5 rounded-full">
                      {card.category || 'Vocab'}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleFlashcardMastered(card.id);
                        if (!card.mastered) firePastelConfetti();
                      }}
                      className="p-1 rounded-full text-xs flex items-center gap-1 hover:bg-[#F0E5F8]"
                    >
                      {card.mastered ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 fill-emerald-100" />
                      ) : (
                        <span className="text-[10px] text-[#A291AB] hover:text-[#7E22CE]">Mark Mastered</span>
                      )}
                    </button>
                  </div>

                  {!isFlipped ? (
                    <div className="my-3 text-center">
                      <h4 className="text-2xl font-bold font-title text-[#473450] tracking-wide">
                        {card.word}
                      </h4>
                      {card.phonetic && (
                        <p className="text-xs text-[#9B88A5] font-mono mt-1">{card.phonetic}</p>
                      )}
                      <p className="text-[11px] text-[#B09EB8] mt-2 flex items-center justify-center gap-1">
                        <RotateCw className="w-3 h-3" />
                        <span>Click to flip definition</span>
                      </p>
                    </div>
                  ) : (
                    <div className="my-2 text-left space-y-2 animate-in fade-in duration-200">
                      <p className="text-xs text-[#4F3D57] font-medium leading-relaxed">
                        {card.definition}
                      </p>
                      <div className="bg-[#FAF5FC] border-l-2 border-[#A855F7] p-2 rounded-r-lg text-[11px] text-[#6E5677] italic">
                        "{card.example}"
                      </div>
                    </div>
                  )}

                  <div className="pt-2 border-t border-[#F2E8F8] flex items-center justify-between text-[10px] text-[#9785A1]">
                    <div className="flex items-center gap-2">
                      <span>Flip Card</span>
                      {card.mastered && <span className="text-emerald-600 font-bold">♡ Mastered</span>}
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteFlashcard(card.id);
                      }}
                      className="p-1 text-[#B09EB8] hover:text-rose-500 rounded-md transition-colors cursor-pointer"
                      title="Delete card"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {englishData.vocabulary.length > VOCAB_PAGE_SIZE && (
            <div className="flex items-center justify-center gap-3 pt-2">
              {visibleVocabCount < englishData.vocabulary.length && (
                <button
                  type="button"
                  onClick={() => {
                    playSoftPop();
                    setVisibleVocabCount((prev) => prev + VOCAB_PAGE_SIZE);
                  }}
                  className="px-5 py-2 rounded-2xl text-xs font-semibold text-[#7E22CE] bg-[#F5EEFB] hover:bg-[#EEDFFA] border border-[#E2D0F2] shadow-2xs transition-colors cursor-pointer"
                >
                  Show More ({englishData.vocabulary.length - visibleVocabCount} more)
                </button>
              )}
              {visibleVocabCount > VOCAB_PAGE_SIZE && (
                <button
                  type="button"
                  onClick={() => {
                    playSoftPop();
                    setVisibleVocabCount(VOCAB_PAGE_SIZE);
                  }}
                  className="px-4 py-2 rounded-2xl text-xs font-semibold text-[#7A6686] bg-white hover:bg-[#FAF6FC] border border-[#EADCF0] shadow-2xs transition-colors cursor-pointer"
                >
                  Show Less
                </button>
              )}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: SPEAKING RECORDINGS */}
      {activeTab === 'speaking' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-xs text-[#7A6686]">
              Keep record of your weekly monologues, speaking exercises, and pronunciation drills.
            </p>
            <button
              onClick={() => setShowAddSpeakingModal(true)}
              className="px-3.5 py-1.5 rounded-xl text-xs font-semibold text-white bg-[#A855F7] hover:bg-[#9333EA] flex items-center gap-1.5 shadow-xs"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Log Spoken Reflection</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {englishData.speaking.map((log) => (
              <div
                key={log.id}
                className="bg-white/95 rounded-3xl p-5 border border-[#EADCF0] shadow-soft-card flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between pb-2 border-b border-[#F2E8F8]">
                    <span className="text-[11px] font-semibold text-[#8B7498]">{log.date}</span>
                    <span className="text-xs font-mono font-bold text-[#A855F7] bg-[#F5EEFB] px-2 py-0.5 rounded-full flex items-center gap-1">
                      <Play className="w-2.5 h-2.5 fill-current" />
                      {log.duration}
                    </span>
                  </div>
                  <h4 className="text-base font-bold font-title text-[#473450] mt-3">
                    {log.title}
                  </h4>
                  <p className="text-xs text-[#6E587B] mt-2 leading-relaxed bg-[#FAF6FC] p-3 rounded-2xl border border-[#EFE5F5]">
                    {log.notes}
                  </p>
                  {(log.audioUrl || speakingAudioMap[log.id]) ? (
                    <div className="mt-3 pt-2 border-t border-[#F2E8F8]">
                      <div className="flex items-center gap-1.5 text-[10px] font-semibold text-[#8C52AA] mb-1.5">
                        <Volume2 className="w-3.5 h-3.5 text-[#A855F7]" />
                        <span>Voice Recording Playback</span>
                      </div>
                      <audio controls src={log.audioUrl || speakingAudioMap[log.id]} className="w-full h-8 rounded-lg" preload="metadata" />
                    </div>
                  ) : log.hasAudio ? (
                    <div className="mt-3 pt-2 border-t border-[#F2E8F8] text-[10px] text-[#8C7A96] italic">
                      Loading saved voice recording...
                    </div>
                  ) : null}
                </div>

                <div className="pt-3 mt-3 border-t border-[#F2E8F8] flex items-center justify-between text-xs text-[#9B88A5]">
                  <span>Speaking Journal</span>
                  <div className="flex items-center gap-2">
                    <span className="text-purple-600 font-semibold">Self-reviewed ♡</span>
                    <button
                      type="button"
                      onClick={() => deleteSpeakingLog(log.id)}
                      className="p-1 text-[#B09EB8] hover:text-rose-500 rounded-md transition-colors cursor-pointer"
                      title="Delete recording"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: WRITING ESSAYS */}
      {activeTab === 'writing' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-xs text-[#7A6686]">
              Submitted reflective essays, deliberate vocabulary practice, and structural outlines.
            </p>
            <button
              onClick={() => setShowAddWritingModal(true)}
              className="px-3.5 py-1.5 rounded-xl text-xs font-semibold text-white bg-[#A855F7] hover:bg-[#9333EA] flex items-center gap-1.5 shadow-xs"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Submit New Essay</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {englishData.writing.map((essay) => (
              <div
                key={essay.id}
                className="bg-white/95 rounded-3xl p-5 border border-[#EADCF0] shadow-soft-card flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between pb-2 border-b border-[#F2E8F8]">
                    <span className="text-[11px] font-semibold text-[#8B7498]">{essay.date}</span>
                    <span className="text-xs font-mono font-bold text-[#EC4899] bg-[#FDF2F8] px-2 py-0.5 rounded-full">
                      {essay.words} words
                    </span>
                  </div>
                  <h4 className="text-base font-bold font-title text-[#473450] mt-3">
                    {essay.title}
                  </h4>
                  <p className="text-xs text-[#6E587B] mt-2 leading-relaxed italic bg-[#FFFBF7] p-3 rounded-2xl border border-[#F6EBDD]">
                    "{essay.excerpt}"
                  </p>
                </div>

                <div className="pt-3 mt-3 border-t border-[#F2E8F8] flex items-center justify-between text-xs text-[#9B88A5]">
                  <span className="bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full text-[10px] font-bold">
                    {essay.status || 'Published'}
                  </span>
                  <div className="flex items-center gap-2">
                    <span>Writing Archive</span>
                    <button
                      type="button"
                      onClick={() => deleteWritingEssay(essay.id)}
                      className="p-1 text-[#B09EB8] hover:text-rose-500 rounded-md transition-colors cursor-pointer"
                      title="Delete essay"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: LISTENING & PODCASTS */}
      {activeTab === 'listening' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-xs text-[#7A6686]">
              Podcasts, lectures, and interviews logged with distilled takeaways.
            </p>
            <button
              onClick={() => setShowAddPodcastModal(true)}
              className="px-3.5 py-1.5 rounded-xl text-xs font-semibold text-white bg-[#A855F7] hover:bg-[#9333EA] flex items-center gap-1.5 shadow-xs"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Log Podcast</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {englishData.listening.map((item) => (
              <div
                key={item.id}
                className="bg-white/95 rounded-3xl p-5 border border-[#EADCF0] shadow-soft-card flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between pb-2 border-b border-[#F2E8F8]">
                    <span className="text-[11px] font-semibold text-[#8B7498]">{item.date}</span>
                    <span className="text-xs font-mono font-bold text-[#3B82F6] bg-[#EFF6FF] px-2 py-0.5 rounded-full">
                      {item.duration}
                    </span>
                  </div>
                  <h4 className="text-base font-bold font-title text-[#473450] mt-3">
                    {item.title}
                  </h4>
                  <p className="text-[11px] text-[#A291AB] mt-0.5">Host: {item.host}</p>
                  {item.url && (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#A855F7] hover:text-[#7E22CE] underline mt-1.5"
                    >
                      <span>Listen / View Episode</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                  <div className="mt-3 bg-[#FAF5FD] p-3 rounded-2xl border border-[#EADBEE]">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#9333EA] block mb-1">
                      Key Takeaway
                    </span>
                    <p className="text-xs text-[#685375] leading-relaxed">
                      {item.keyTakeaway}
                    </p>
                  </div>
                </div>

                <div className="pt-3 mt-3 border-t border-[#F2E8F8] flex items-center justify-between text-xs text-[#9B88A5]">
                  <span>Active Listening</span>
                  <div className="flex items-center gap-2">
                    <span className="text-emerald-600 font-semibold">Completed ♡</span>
                    <button
                      type="button"
                      onClick={() => deletePodcastLog(item.id)}
                      className="p-1 text-[#B09EB8] hover:text-rose-500 rounded-md transition-colors cursor-pointer"
                      title="Delete podcast"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Add Vocab Modal */}
      {showAddVocabModal && (
        <div className="fixed inset-0 bg-purple-950/30 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl p-6 w-full max-w-sm border border-[#EADDF0] shadow-2xl">
            <h3 className="text-base font-bold text-[#4B3953] font-title mb-2">
              Add New Expression 🌸
            </h3>
            <form onSubmit={handleAddVocab} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-[#665370] mb-1">
                  Word / Idiom
                </label>
                <input
                  type="text"
                  placeholder="e.g. Ubiquitous"
                  value={newWord}
                  onChange={(e) => setNewWord(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-[#DECDE7] rounded-xl focus:border-[#A855F7] focus:outline-hidden"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#665370] mb-1">
                  Definition
                </label>
                <textarea
                  rows={2}
                  placeholder="Present, appearing, or found everywhere."
                  value={newDef}
                  onChange={(e) => setNewDef(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-[#DECDE7] rounded-xl focus:border-[#A855F7] focus:outline-hidden"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#665370] mb-1">
                  Example Sentence
                </label>
                <input
                  type="text"
                  placeholder="Smartphones have become ubiquitous in modern life."
                  value={newEx}
                  onChange={(e) => setNewEx(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-[#DECDE7] rounded-xl focus:border-[#A855F7] focus:outline-hidden"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddVocabModal(false)}
                  className="px-3 py-1.5 text-xs text-[#7D6B87]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 text-xs font-semibold text-white bg-[#A855F7] hover:bg-[#9333EA] rounded-xl"
                >
                  Save Word
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Speaking Modal */}
      {showAddSpeakingModal && (
        <div className="fixed inset-0 bg-purple-950/30 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl p-6 w-full max-w-sm border border-[#EADDF0] shadow-2xl">
            <div className="flex items-center justify-between pb-2 border-b border-[#F2E8F8] mb-3">
              <h3 className="text-base font-bold text-[#4B3953] font-title flex items-center gap-1.5">
                <Mic className="w-4 h-4 text-[#A855F7]" />
                <span>Record Spoken Monologue ♡</span>
              </h3>
              <button
                type="button"
                onClick={handleCloseSpeakingModal}
                className="text-[#9C8AA6] hover:text-[#554160] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAddSpeaking} className="space-y-3.5">
              {/* Voice Recorder & Upload Section */}
              <div className="space-y-2">
                <label className="block text-xs font-semibold text-[#665370]">
                  Voice Audio (Record or Upload)
                </label>

                {isRecording ? (
                  <div className="flex items-center justify-between p-3 bg-rose-50 border border-rose-200 rounded-2xl">
                    <div className="flex items-center gap-2 text-rose-600 font-bold text-xs">
                      <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-ping" />
                      <span>Recording: {Math.floor(recordingSeconds / 60)}:{String(recordingSeconds % 60).padStart(2, '0')}</span>
                    </div>
                    <button
                      type="button"
                      onClick={stopRecording}
                      className="px-3 py-1 bg-rose-500 hover:bg-rose-600 text-white text-xs font-semibold rounded-xl flex items-center gap-1 shadow-xs cursor-pointer transition-colors"
                    >
                      <Square className="w-3 h-3 fill-current" />
                      <span>Stop</span>
                    </button>
                  </div>
                ) : audioDataUrl ? (
                  <div className="p-3 bg-[#FAF5FD] border border-[#EADBEE] rounded-2xl space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold text-[#7E22CE] flex items-center gap-1">
                        <Volume2 className="w-3.5 h-3.5 text-[#A855F7]" />
                        <span>Recorded Audio ({newSpeakingDuration})</span>
                      </span>
                      <button
                        type="button"
                        onClick={resetAudio}
                        className="text-[10px] text-rose-500 hover:text-rose-700 font-semibold flex items-center gap-1 cursor-pointer"
                      >
                        <RotateCcw className="w-3 h-3" />
                        <span>Re-record</span>
                      </button>
                    </div>
                    <audio controls src={audioDataUrl} className="w-full h-8 rounded-lg" />
                  </div>
                ) : (
                  <div className="space-y-2">
                    <button
                      type="button"
                      onClick={startRecording}
                      className="w-full py-2.5 px-3 bg-[#F7EFFC] hover:bg-[#EEDFFA] border border-[#EADBEE] text-[#7E22CE] rounded-xl text-xs font-bold flex items-center justify-center gap-2 shadow-2xs transition-colors cursor-pointer"
                    >
                      <Mic className="w-4 h-4 text-[#A855F7]" />
                      <span>Click to Start Live Recording</span>
                    </button>

                    <label className="flex items-center justify-center gap-1.5 p-2 border border-dashed border-[#DECDE7] hover:border-[#A855F7] rounded-xl text-[11px] text-[#7A6686] hover:text-[#5B3E6E] cursor-pointer transition-colors bg-white">
                      <Upload className="w-3.5 h-3.5 text-[#A855F7]" />
                      <span>Or upload audio file (.mp3, .wav, .m4a)</span>
                      <input
                        type="file"
                        accept="audio/*"
                        onChange={handleAudioFileUpload}
                        className="hidden"
                      />
                    </label>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#665370] mb-1">
                  Topic / Title
                </label>
                <input
                  type="text"
                  placeholder="Reviewing today's AI breakthroughs"
                  value={newSpeakingTitle}
                  onChange={(e) => setNewSpeakingTitle(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-[#DECDE7] rounded-xl focus:border-[#A855F7] focus:outline-hidden"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#665370] mb-1">
                  Self-critique & Pronunciation Notes (Optional)
                </label>
                <textarea
                  rows={2}
                  placeholder="Pacing felt comfortable, reduced fillers."
                  value={newSpeakingNotes}
                  onChange={(e) => setNewSpeakingNotes(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-[#DECDE7] rounded-xl focus:border-[#A855F7] focus:outline-hidden"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-[#F5EDFA]">
                <button
                  type="button"
                  onClick={handleCloseSpeakingModal}
                  className="px-3 py-1.5 text-xs text-[#7D6B87] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 text-xs font-semibold text-white bg-[#A855F7] hover:bg-[#9333EA] rounded-xl cursor-pointer shadow-xs"
                >
                  Save Reflection
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Essay Modal */}
      {showAddWritingModal && (
        <div className="fixed inset-0 bg-purple-950/30 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl p-6 w-full max-w-md border border-[#EADDF0] shadow-2xl">
            <h3 className="text-base font-bold text-[#4B3953] font-title mb-2">
              Submit Essay Reflection 🌸
            </h3>
            <form onSubmit={handleAddWriting} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-[#665370] mb-1">
                  Essay Title
                </label>
                <input
                  type="text"
                  placeholder="On Patience and Compound Growth"
                  value={newEssayTitle}
                  onChange={(e) => setNewEssayTitle(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-[#DECDE7] rounded-xl focus:border-[#A855F7] focus:outline-hidden"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#665370] mb-1">
                  Essay Content / Excerpt
                </label>
                <textarea
                  rows={4}
                  placeholder="Write your thoughts here..."
                  value={newEssayText}
                  onChange={(e) => setNewEssayText(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-[#DECDE7] rounded-xl focus:border-[#A855F7] focus:outline-hidden"
                  required
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddWritingModal(false)}
                  className="px-3 py-1.5 text-xs text-[#7D6B87]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 text-xs font-semibold text-white bg-[#A855F7] hover:bg-[#9333EA] rounded-xl"
                >
                  Submit Essay
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Podcast Modal */}
      {showAddPodcastModal && (
        <div className="fixed inset-0 bg-purple-950/30 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl p-6 w-full max-w-sm border border-[#EADDF0] shadow-2xl">
            <h3 className="text-base font-bold text-[#4B3953] font-title mb-2">
              Log Podcast Episode ♡
            </h3>
            <form onSubmit={handleAddPodcast} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-[#665370] mb-1">
                  Podcast / Episode Title
                </label>
                <input
                  type="text"
                  placeholder="The Mel Robbins Show - Episode 42"
                  value={newPodcastTitle}
                  onChange={(e) => setNewPodcastTitle(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-[#DECDE7] rounded-xl focus:border-[#A855F7] focus:outline-hidden"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#665370] mb-1">
                  Podcast / Audio URL (Optional)
                </label>
                <input
                  type="url"
                  placeholder="https://open.spotify.com/episode/... or YouTube"
                  value={newPodcastUrl}
                  onChange={(e) => setNewPodcastUrl(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-[#DECDE7] rounded-xl focus:border-[#A855F7] focus:outline-hidden"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#665370] mb-1">
                  Key Takeaway / Lesson
                </label>
                <textarea
                  rows={2}
                  placeholder="Action creates inspiration, not the other way around."
                  value={newPodcastTakeaway}
                  onChange={(e) => setNewPodcastTakeaway(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-[#DECDE7] rounded-xl focus:border-[#A855F7] focus:outline-hidden"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddPodcastModal(false)}
                  className="px-3 py-1.5 text-xs text-[#7D6B87] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 text-xs font-semibold text-white bg-[#A855F7] hover:bg-[#9333EA] rounded-xl cursor-pointer"
                >
                  Save Episode
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

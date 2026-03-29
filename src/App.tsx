/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  GraduationCap, 
  CheckCircle2, 
  XCircle, 
  ChevronRight, 
  RotateCcw, 
  Trophy,
  Volume2,
  Sparkles,
  Star,
  Heart,
  Music
} from 'lucide-react';
import { APP_DATA } from './data';

type Tab = 'learn' | 'quiz' | 'results';

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('learn');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<number, string>>({});
  const [showFeedback, setShowFeedback] = useState(false);
  const [lastAnswerCorrect, setLastAnswerCorrect] = useState<boolean | null>(null);

  const quizQuestions = APP_DATA.quiz;
  const currentQuestion = quizQuestions[currentQuestionIndex];
  
  const score = useMemo(() => {
    return Object.entries(userAnswers).reduce((acc, [id, answer]) => {
      const key = id as keyof typeof APP_DATA.answerKey;
      return APP_DATA.answerKey[key] === answer ? acc + 1 : acc;
    }, 0);
  }, [userAnswers]);

  const handleAnswer = (answer: string) => {
    if (showFeedback) return;

    const key = currentQuestion.id.toString() as keyof typeof APP_DATA.answerKey;
    const isCorrect = APP_DATA.answerKey[key] === answer;
    setLastAnswerCorrect(isCorrect);
    setUserAnswers(prev => ({ ...prev, [currentQuestion.id]: answer }));
    setShowFeedback(true);

    setTimeout(() => {
      setShowFeedback(false);
      setLastAnswerCorrect(null);
      if (currentQuestionIndex < quizQuestions.length - 1) {
        setCurrentQuestionIndex(prev => prev + 1);
      } else {
        setActiveTab('results');
      }
    }, 1000);
  };

  const resetQuiz = () => {
    setCurrentQuestionIndex(0);
    setUserAnswers({});
    setActiveTab('quiz');
    setShowFeedback(false);
  };

  const speak = (text: string) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = 0.9;
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="min-h-screen text-[#2D3436] pb-20">
      {/* Header */}
      <header className="pt-8 pb-4 px-4">
        <div className="max-w-5xl mx-auto flex flex-col items-center gap-6">
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="flex items-center gap-4 bg-white px-6 py-3 rounded-full shadow-xl border-4 border-indigo-100"
          >
            <div className="w-12 h-12 bg-gradient-to-br from-indigo-400 to-purple-500 rounded-full flex items-center justify-center text-white shadow-lg">
              <GraduationCap size={28} />
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-indigo-600">
              Pronunciation Coach 🎨
            </h1>
          </motion.div>
          
          <nav className="flex bg-white/50 backdrop-blur-sm p-2 rounded-3xl border-2 border-white shadow-sm">
            {(['learn', 'quiz'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-8 py-2.5 rounded-2xl text-lg font-bold transition-all ${
                  activeTab === tab 
                    ? 'bg-indigo-500 text-white shadow-lg scale-105' 
                    : 'text-gray-400 hover:text-indigo-400'
                }`}
              >
                {tab === 'learn' ? '📚 Learn' : '🎯 Quiz'}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 mt-8">
        <AnimatePresence mode="wait">
          {activeTab === 'learn' && (
            <motion.div
              key="learn"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-12"
            >
              {/* Rules Section */}
              <section>
                <div className="flex items-center justify-center gap-3 mb-8">
                  <Sparkles className="text-yellow-500" />
                  <h2 className="text-3xl font-bold text-center">Magic Rules</h2>
                  <Sparkles className="text-yellow-500" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <RuleCard 
                    sound="/s/" 
                    rule={APP_DATA.rules['/s/']} 
                    color="rose" 
                    emoji="🐱"
                  />
                  <RuleCard 
                    sound="/z/" 
                    rule={APP_DATA.rules['/z/']} 
                    color="sky" 
                    emoji="🐶"
                  />
                  <RuleCard 
                    sound="/ɪz/" 
                    rule={APP_DATA.rules['/ɪz/']} 
                    color="orange" 
                    emoji="🚌"
                  />
                </div>
              </section>

              {/* Word Lists Section */}
              <section>
                <div className="flex items-center justify-center gap-3 mb-8">
                  <Music className="text-purple-500" />
                  <h2 className="text-3xl font-bold text-center">Word Playground</h2>
                  <Music className="text-purple-500" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <WordList title="The /s/ Team" words={APP_DATA.words.s_sound} onSpeak={speak} color="rose" />
                  <WordList title="The /z/ Crew" words={APP_DATA.words.z_sound} onSpeak={speak} color="sky" />
                  <WordList title="The /ɪz/ Party" words={APP_DATA.words.iz_sound} onSpeak={speak} color="orange" />
                </div>
              </section>
            </motion.div>
          )}

          {activeTab === 'quiz' && (
            <motion.div
              key="quiz"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="max-w-2xl mx-auto"
            >
              <div className="cute-card overflow-hidden bg-white relative">
                {/* Decorative elements */}
                <div className="absolute top-4 left-4 text-yellow-400 opacity-20"><Star size={40} fill="currentColor" /></div>
                <div className="absolute bottom-4 right-4 text-rose-400 opacity-20"><Heart size={40} fill="currentColor" /></div>

                {/* Progress Bar */}
                <div className="h-4 bg-gray-100 w-full">
                  <motion.div 
                    className="h-full bg-gradient-to-r from-indigo-400 to-purple-500"
                    initial={{ width: 0 }}
                    animate={{ width: `${((currentQuestionIndex + 1) / quizQuestions.length) * 100}%` }}
                  />
                </div>

                <div className="p-8 sm:p-12 text-center relative z-10">
                  <div className="flex justify-between items-center mb-10">
                    <span className="px-4 py-1.5 bg-gray-100 rounded-full text-sm font-bold text-gray-500">
                      Step {currentQuestionIndex + 1} / {quizQuestions.length}
                    </span>
                    <div className="flex items-center gap-2 px-4 py-1.5 bg-yellow-100 rounded-full text-sm font-bold text-yellow-700">
                      <Star size={16} fill="currentColor" /> {score} Points
                    </div>
                  </div>

                  <motion.div
                    key={currentQuestion.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-12"
                  >
                    <h3 className="text-6xl sm:text-7xl font-bold text-indigo-600 mb-6 drop-shadow-sm">
                      {currentQuestion.word}
                    </h3>
                    <button 
                      onClick={() => speak(currentQuestion.word)}
                      className="w-16 h-16 rounded-full bg-indigo-50 text-indigo-500 hover:bg-indigo-100 hover:scale-110 transition-all flex items-center justify-center shadow-inner"
                    >
                      <Volume2 size={32} />
                    </button>
                  </motion.div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    {(['/s/', '/z/', '/ɪz/'] as const).map((option) => {
                      const key = currentQuestion.id.toString() as keyof typeof APP_DATA.answerKey;
                      const isCorrectAnswer = APP_DATA.answerKey[key] === option;
                      
                      return (
                        <button
                          key={option}
                          onClick={() => handleAnswer(option)}
                          disabled={showFeedback}
                          className={`
                            py-6 px-4 rounded-3xl text-2xl font-bold border-4 transition-all cute-button
                            ${showFeedback && isCorrectAnswer
                              ? 'bg-emerald-400 border-emerald-500 text-white scale-105 shadow-lg'
                              : showFeedback && userAnswers[currentQuestion.id] === option && !lastAnswerCorrect
                              ? 'bg-rose-400 border-rose-500 text-white scale-95'
                              : 'bg-white border-gray-100 hover:border-indigo-300 hover:bg-indigo-50 text-gray-600'
                            }
                          `}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>

                  <AnimatePresence>
                    {showFeedback && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        className={`mt-10 text-3xl font-bold flex items-center justify-center gap-3 ${lastAnswerCorrect ? 'text-emerald-500' : 'text-rose-500'}`}
                      >
                        {lastAnswerCorrect ? (
                          <><CheckCircle2 size={32} /> Awesome!</>
                        ) : (
                          <><XCircle size={32} /> Oopsie!</>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'results' && (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-2xl mx-auto text-center"
            >
              <div className="cute-card p-12 bg-white">
                <motion.div 
                  animate={{ rotate: [0, -10, 10, -10, 10, 0] }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="w-24 h-24 bg-yellow-100 text-yellow-500 rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner"
                >
                  <Trophy size={48} />
                </motion.div>
                <h2 className="text-4xl font-bold mb-4">Super Star! 🌟</h2>
                <p className="text-gray-500 text-lg mb-10 font-medium">You finished the pronunciation challenge!</p>
                
                <div className="grid grid-cols-2 gap-6 mb-12">
                  <div className="bg-indigo-50 p-8 rounded-[2rem] border-2 border-indigo-100">
                    <div className="text-5xl font-bold text-indigo-600 mb-1">{score}</div>
                    <div className="text-sm text-indigo-400 font-bold uppercase tracking-wider">Correct</div>
                  </div>
                  <div className="bg-purple-50 p-8 rounded-[2rem] border-2 border-purple-100">
                    <div className="text-5xl font-bold text-purple-600 mb-1">{Math.round((score / quizQuestions.length) * 100)}%</div>
                    <div className="text-sm text-purple-400 font-bold uppercase tracking-wider">Accuracy</div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-6 justify-center">
                  <button
                    onClick={resetQuiz}
                    className="cute-button flex items-center justify-center gap-2 px-10 py-5 bg-indigo-500 text-white rounded-3xl font-bold text-xl hover:bg-indigo-600 shadow-xl shadow-indigo-200"
                  >
                    <RotateCcw size={24} /> Play Again
                  </button>
                  <button
                    onClick={() => setActiveTab('learn')}
                    className="cute-button flex items-center justify-center gap-2 px-10 py-5 bg-white border-4 border-gray-100 text-gray-600 rounded-3xl font-bold text-xl hover:bg-gray-50"
                  >
                    <BookOpen size={24} /> Review
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}

function RuleCard({ sound, rule, color, emoji }: { sound: string, rule: any, color: string, emoji: string }) {
  const colorMap: Record<string, string> = {
    rose: 'bg-rose-50 border-rose-100 text-rose-600',
    sky: 'bg-sky-50 border-sky-100 text-sky-600',
    orange: 'bg-orange-50 border-orange-100 text-orange-600'
  };

  const accentMap: Record<string, string> = {
    rose: 'bg-rose-500',
    sky: 'bg-sky-500',
    orange: 'bg-orange-500'
  };

  return (
    <motion.div 
      whileHover={{ y: -8 }}
      className={`cute-card p-8 flex flex-col h-full ${colorMap[color]}`}
    >
      <div className="flex justify-between items-start mb-6">
        <div className="text-4xl font-bold font-mono">{sound}</div>
        <div className="text-4xl">{emoji}</div>
      </div>
      
      <p className="text-lg font-medium leading-relaxed mb-6 text-gray-700">
        {rule.description_vi}
      </p>
      
      <div className="mb-8 p-4 bg-white/80 rounded-2xl border-2 border-white shadow-sm italic text-gray-600 text-sm">
        <span className="font-bold block mb-1 text-gray-400 uppercase text-[10px] tracking-widest">Teacher's Tip</span>
        "{rule.tip}"
      </div>

      <div className="mt-auto">
        <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">Try these!</p>
        <div className="flex flex-wrap gap-2">
          {rule.examples.map((ex: string) => (
            <span key={ex} className={`px-3 py-1.5 rounded-xl text-white text-sm font-bold shadow-sm ${accentMap[color]}`}>
              {ex}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function WordList({ title, words, onSpeak, color }: { title: string, words: readonly string[], onSpeak: (t: string) => void, color: string }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const displayWords = isExpanded ? words : words.slice(0, 10);

  const colorMap: Record<string, string> = {
    rose: 'border-rose-100 bg-rose-50/30',
    sky: 'border-sky-100 bg-sky-50/30',
    orange: 'border-orange-100 bg-orange-50/30'
  };

  const buttonMap: Record<string, string> = {
    rose: 'hover:bg-rose-100 text-rose-600',
    sky: 'hover:bg-sky-100 text-sky-600',
    orange: 'hover:bg-orange-100 text-orange-600'
  };

  return (
    <div className={`cute-card overflow-hidden flex flex-col ${colorMap[color]}`}>
      <div className="p-5 border-b-4 border-black/5 bg-white">
        <h3 className="font-bold text-xl text-gray-700">{title}</h3>
      </div>
      <div className="p-5 flex-1">
        <div className="grid grid-cols-2 gap-3">
          {displayWords.map(word => (
            <button
              key={word}
              onClick={() => onSpeak(word)}
              className={`flex items-center justify-between px-4 py-3 rounded-2xl bg-white border-2 border-black/5 shadow-sm transition-all hover:scale-105 active:scale-95 group ${buttonMap[color]}`}
            >
              <span className="font-bold">{word}</span>
              <Volume2 size={16} className="opacity-30 group-hover:opacity-100 transition-opacity" />
            </button>
          ))}
        </div>
      </div>
      {words.length > 10 && (
        <button 
          onClick={() => setIsExpanded(!isExpanded)}
          className="w-full p-4 text-sm font-bold text-gray-400 hover:text-indigo-500 hover:bg-white transition-all flex items-center justify-center gap-2"
        >
          {isExpanded ? 'Show Less' : `More Words (${words.length})`}
          <ChevronRight size={18} className={`transition-transform ${isExpanded ? '-rotate-90' : 'rotate-90'}`} />
        </button>
      )}
    </div>
  );
}

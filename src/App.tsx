/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  CheckCircle2, 
  XCircle, 
  MessageSquare, 
  BookOpen, 
  User, 
  Star, 
  ChevronRight, 
  Lightbulb,
  CornerRightDown
} from 'lucide-react';

// --- Types ---

interface Exercise {
  id: string;
  type: 'multiple-choice' | 'fill-in' | 'video' | 'image';
  question: string;
  options?: string[];
  answer: string;
  explanation?: string;
  mediaUrl?: string;
  category: 'Video' | 'Image' | 'Test';
}

interface Review {
  id: number;
  name: string;
  text: string;
  stars: number;
  role: string;
}

// --- Exercises Data ---

const EXERCISES: Exercise[] = [
  // Video Section
  {
    id: 'v1',
    type: 'video',
    category: 'Video',
    question: "Watch the video. According to the lesson, how do we form the negative of 'to be'?",
    options: ["Add 'not' after the verb", "Put 'not' before the verb", "Change the verb form"],
    answer: "Add 'not' after the verb",
    explanation: "In English, for the verb 'to be', we simply add 'not' (e.g., 'I am not').",
    mediaUrl: "https://www.youtube.com/embed/Xp0EnHOf1E0"
  },
  {
    id: 'v2',
    type: 'video',
    category: 'Video',
    question: "Listen to the pronunciation in the video. Which contraction is used for 'She is'?",
    options: ["She's", "Shes", "She is"],
    answer: "She's",
    explanation: "The apostrophe replaces the letter 'i' in 'is'.",
    mediaUrl: "https://www.youtube.com/embed/mK9-fS-U4mE"
  },
  {
    id: 'v3',
    type: 'video',
    category: 'Video',
    question: "Watch carefully. How do we pronounce 'aren't'?",
    options: ["/ɑːnt/", "/eɪrənt/", "/ɑːrənt/"],
    answer: "/ɑːnt/",
    explanation: "In standard British English, 'aren't' is pronounced with a long 'ah' sound.",
    mediaUrl: "https://www.youtube.com/embed/mK9-fS-U4mE"
  },
  {
    id: 'v4',
    type: 'video',
    category: 'Video',
    question: "In the video, what is the short form of 'I am'?",
    options: ["I'm", "Im", "I am"],
    answer: "I'm",
    explanation: "We use an apostrophe to replace the 'a' in 'am'.",
    mediaUrl: "https://www.youtube.com/embed/Xp0EnHOf1E0"
  },
  // Image Section
  {
    id: 'i1',
    type: 'image',
    category: 'Image',
    question: "Look at the image of Greta. What is her profession?",
    options: ["Doctor", "Teacher", "Chef"],
    answer: "Teacher",
    explanation: "Greta is your English teacher and guide on this platform.",
    mediaUrl: "/assets/greta.jpg"
  },
  {
    id: 'i2',
    type: 'image',
    category: 'Image',
    question: "Look at the classroom. What is 'il banco' in English?",
    options: ["Chair", "Desk", "Window"],
    answer: "Desk",
    explanation: "A 'desk' is the table where students work.",
    mediaUrl: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 'i3',
    type: 'image',
    category: 'Image',
    question: "What is this object used for writing called in English?",
    options: ["Pen", "Eraser", "Ruler"],
    answer: "Pen",
    explanation: "A pen is used for writing with ink.",
    mediaUrl: "https://images.unsplash.com/photo-1585336261022-680e295ce3fe?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 'i4',
    type: 'image',
    category: 'Image',
    question: "Look at the school bag. What do we call it in English?",
    options: ["Backpack", "Suitcase", "Wallet"],
    answer: "Backpack",
    explanation: "A backpack is used to carry books to school.",
    mediaUrl: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=800"
  },
  // Test Section
  {
    id: 't1',
    type: 'multiple-choice',
    category: 'Test',
    question: "Complete: 'I _____ a student.'",
    options: ['am', 'is', 'are'],
    answer: 'am',
    explanation: "With the subject 'I', we always use 'am'."
  },
  {
    id: 't2',
    type: 'multiple-choice',
    category: 'Test',
    question: "Complete: 'They _____ from Italy.'",
    options: ['am', 'is', 'are'],
    answer: 'are',
    explanation: "For plural subjects like 'They', we use 'are'."
  },
  {
    id: 't3',
    type: 'fill-in',
    category: 'Test',
    question: "Fill in: 'The book _____ on the table.'",
    answer: 'is',
    explanation: "'The book' is singular (it), so we use 'is'."
  },
  {
    id: 't4',
    type: 'multiple-choice',
    category: 'Test',
    question: "Complete: '_____ you happy?'",
    options: ['Am', 'Is', 'Are'],
    answer: 'Are',
    explanation: "For questions with 'you', we use 'Are'."
  },
  {
    id: 't5',
    type: 'fill-in',
    category: 'Test',
    question: "Fill in: 'She _____ not at school today.'",
    answer: 'is',
    explanation: "For 'She', we use the verb 'is'."
  },
  {
    id: 't6',
    type: 'fill-in',
    category: 'Test',
    question: "Fill in: 'How _____ you today?'",
    answer: 'are',
    explanation: "For questions with 'you', we use 'are'."
  }
];

// --- Translations ---

const TRANSLATIONS = {
  en: {
    nav: {
      about: "About Me",
      exercises: "Exercises",
      reviews: "Reviews",
      speaking: "Speaking Practice"
    },
    hero: {
      badge: "Learning English the Fun Way",
      title: "Master English with",
      name: "Greta",
      description: "Welcome! I'm Greta, your guide to learning English. I offer interactive exercises for middle school students and cutting-edge AI tools to improve your speaking.",
      ctaExercises: "Start Exercises",
      ctaAI: "Try AI Chatbot"
    },
    about: {
      tag: "MY MISSION",
      title: "Greta's Mission",
      description: "I've been teaching English for over ten years, specializing in helping middle school students overcome initial hurdles with grammar and conversation.",
      card1Title: "Personalized Approach",
      card1Desc: "Every student has different times. My site is designed to let you practice at your own pace.",
      card2Title: "Focus on Speaking",
      card2Desc: "Translation is not enough. Thanks to the integrated AI chatbot, you can practice real conversation."
    },
    exercises: {
      tag: "INTERACTIVE PRACTICE",
      title: "Test Yourself",
      categories: {
        all: "All",
        video: "Video",
        image: "Image",
        test: "Test"
      },
      description: "Targeted exercises on the",
      focus: "Present Simple of the verb 'To Be'",
      level: "Ideal for A1 level / middle school.",
      exercise: "Exercise",
      check: "Check Answer",
      tryAgain: "Try Again",
      placeholder: "Type your answer here...",
      correct: "Well done!",
      incorrect: "Not quite right.",
      comingSoonMsg: "Want to unlock 50 more exclusive exercises?",
      comingSoon: "Coming Soon"
    },
    reviews: {
      title: "Voices from Students",
      data: [
        { name: "John Smith", text: "The lessons are incredibly clear and the interactive components really help me master grammar. Highly recommended!", stars: 5, role: "High School Student" },
        { name: "Sarah Miller", text: "I finally understood the present simple thanks to Greta's structured approach. It's so direct and effective.", stars: 5, role: "Language Learner" },
        { name: "David Wilson", text: "Amazing platform! The AI speaking tutor is a game-changer for my confidence.", stars: 5, role: "ESL Student" }
      ]
    },
    cta: {
      title: "Ready to speak?",
      description: "The fear of making mistakes is the first obstacle. Try my AI Speaking Tutor: it's patient, doesn't judge, and helps you improve your pronunciation in real-time.",
      button: "Talk to AI Tutor"
    },
    footer: {
      rights: "All rights reserved."
    }
  },
  it: {
    nav: {
      about: "Chi Sono",
      exercises: "Esercizi",
      reviews: "Recensioni",
      speaking: "Speaking Practice"
    },
    hero: {
      badge: "Learning English the Fun Way",
      title: "Impara l'Inglese con",
      name: "Greta",
      description: "Benvenuti! Sono Greta, la vostra guida nell'apprendimento dell'inglese. Offro esercizi interattivi mirati per le scuole medie e strumenti AI all'avanguardia per migliorare il vostro parlato.",
      ctaExercises: "Inizia gli Esercizi",
      ctaAI: "Prova il Chatbot AI"
    },
    about: {
      tag: "CHI SONO",
      title: "La missione di Greta",
      description: "Insegno inglese da oltre dieci anni, specializzandomi nell'aiutare gli studenti delle scuole medie a superare le difficoltà iniziali con la grammatica e la conversazione.",
      card1Title: "Approccio Personalizzato",
      card1Desc: "Ogni studente ha tempi diversi. Il mio sito è pensato per permettervi di esercitarvi al vostro ritmo.",
      card2Title: "Focus sullo Speaking",
      card2Desc: "La traduzione non basta. Grazie al chatbot AI integrato, potrete fare pratica di conversazione reale."
    },
    exercises: {
      tag: "PRATICA INTERATTIVA",
      title: "Mettiti alla prova",
      categories: {
        all: "Tutti",
        video: "Video",
        image: "Immagini",
        test: "Test"
      },
      description: "Esercizi mirati sul",
      focus: "Present Simple del verbo 'To Be'",
      level: "Ideale per il livello A1/scuole medie.",
      exercise: "Esercizio",
      check: "Controlla Risposta",
      tryAgain: "Riprova",
      placeholder: "Scrivi la tua risposta qui...",
      correct: "Ottimo lavoro!",
      incorrect: "Non proprio.",
      comingSoonMsg: "Vuoi sbloccare altri 50 esercizi esclusivi?",
      comingSoon: "Prossimamente"
    },
    reviews: {
      title: "Cosa dicono gli studenti",
      data: [
        { name: "Marco Rossi", text: "Le lezioni sono chiarissime e gli esercizi interattivi aiutano molto a fissare i concetti. Consigliatissimo!", stars: 5, role: "Studente Scuole Medie" },
        { name: "Elena Bianchi", text: "Mio figlio ha finalmente capito il present simple grazie a Greta. Il metodo è semplice e diretto.", stars: 5, role: "Genitore" },
        { name: "Sofia Verdi", text: "Ottima piattaforma, il chatbot per lo speaking è un'aggiunta fantastica!", stars: 4, role: "Studentessa" }
      ]
    },
    cta: {
      title: "Pronto per parlare?",
      description: "La paura di sbagliare è il primo ostacolo. Prova il mio Speaking Tutor AI: è paziente, non giudica e ti aiuta a migliorare la pronuncia in tempo reale.",
      button: "Parla con il Tutor AI"
    },
    footer: {
      rights: "Tutti i diritti riservati."
    }
  }
};

type Language = 'en' | 'it';

// --- Components ---

const ExerciseCard: React.FC<{ exercise: Exercise; t: any }> = ({ exercise, t }) => {
  const [selected, setSelected] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [inputValue, setInputValue] = useState('');

  const isCorrect = (exercise.type === 'multiple-choice' || exercise.type === 'video' || exercise.type === 'image')
    ? selected === exercise.answer 
    : inputValue.toLowerCase().trim() === exercise.answer.toLowerCase();

  const handleCheck = () => {
    setShowResult(true);
  };

  const handleReset = () => {
    setSelected(null);
    setShowResult(false);
    setInputValue('');
  };

  return (
    <motion.div 
      layout
      className="glass rounded-2xl p-6 border border-brand-primary/5 hover:border-brand-accent/30 transition-all shadow-lg group"
      id={`exercise-${exercise.id}`}
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-brand-primary/5 flex items-center justify-center text-brand-primary group-hover:bg-brand-primary group-hover:text-white transition-colors">
            <BookOpen size={16} />
          </div>
          <span className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-400">{t.exercise}</span>
        </div>
      </div>
      
      <p className="text-xl font-serif font-black text-brand-primary mb-6 leading-snug">
        {exercise.question}
      </p>

      {/* Media Content */}
      {exercise.mediaUrl && (
        <div className="mb-6 rounded-xl overflow-hidden border border-slate-100 bg-slate-50">
          {exercise.type === 'video' ? (
            <div className="aspect-video w-full">
              <iframe
                src={exercise.mediaUrl}
                title="Lesson video"
                className="w-full h-full"
                allowFullScreen
              />
            </div>
          ) : exercise.type === 'image' ? (
            <div className="aspect-video w-full">
              <img 
                src={exercise.mediaUrl} 
                alt="Exercise visual" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          ) : null}
        </div>
      )}

      {(exercise.type === 'multiple-choice' || exercise.type === 'video' || exercise.type === 'image') ? (
        <div className="grid gap-2">
          {exercise.options?.map((opt) => (
            <button
              key={opt}
              onClick={() => !showResult && setSelected(opt)}
              disabled={showResult}
              className={`
                group/btn p-3 px-4 rounded-xl text-left border transition-all relative overflow-hidden font-medium text-sm
                ${selected === opt ? 'border-brand-primary bg-brand-primary text-white' : 'border-slate-100 bg-slate-50/50 hover:border-brand-accent/50 text-slate-600'}
                ${showResult && opt === exercise.answer ? 'border-green-500 bg-green-500 text-white' : ''}
                ${showResult && selected === opt && opt !== exercise.answer ? 'border-red-400 bg-red-400 text-white' : ''}
              `}
            >
              <div className="flex justify-between items-center relative z-10">
                <span>{opt}</span>
                {showResult && opt === exercise.answer && <CheckCircle2 size={16} />}
                {showResult && selected === opt && opt !== exercise.answer && <XCircle size={16} />}
              </div>
            </button>
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          <input 
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            disabled={showResult}
            placeholder={t.placeholder}
            className={`
              w-full p-4 rounded-xl border outline-none font-medium transition-all text-base
              ${showResult ? (isCorrect ? 'border-green-500 bg-green-50 text-green-800' : 'border-red-400 bg-red-50 text-red-800') : 'border-slate-100 bg-slate-50/50 focus:border-brand-primary focus:bg-white'}
            `}
          />
        </div>
      )}

      <div className="mt-6 flex items-center justify-between">
        {!showResult ? (
          <button
            onClick={handleCheck}
            disabled={(exercise.type === 'multiple-choice' || exercise.type === 'video' || exercise.type === 'image') ? !selected : !inputValue}
            className="group/check px-6 py-3 bg-brand-primary text-white rounded-full font-black text-[9px] uppercase tracking-widest disabled:opacity-30 hover:scale-105 transition-all flex items-center gap-2 shadow-md shadow-brand-primary/10"
          >
            {t.check} <ChevronRight size={14} className="group-hover/check:translate-x-1 transition-transform" />
          </button>
        ) : (
          <button
            onClick={handleReset}
            className="text-slate-400 hover:text-brand-primary font-black text-[9px] uppercase tracking-widest transition-colors"
          >
            {t.tryAgain}
          </button>
        )}
      </div>

      <AnimatePresence>
        {showResult && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="mt-6 overflow-hidden"
          >
            <div className={`p-4 rounded-xl flex gap-3 ${isCorrect ? 'bg-green-50 border border-green-100' : 'bg-brand-accent/5 border border-brand-accent/10'}`}>
              <Lightbulb className={isCorrect ? 'text-green-600' : 'text-brand-accent'} size={18} />
              <div>
                <p className={`font-black text-[9px] uppercase tracking-wider mb-0.5 ${isCorrect ? 'text-green-800' : 'text-brand-accent'}`}>
                  {isCorrect ? t.correct : t.incorrect}
                </p>
                <p className="text-xs text-slate-600 leading-relaxed font-medium">{exercise.explanation}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'Video' | 'Image' | 'Test'>('All');
  const t = TRANSLATIONS[lang];

  return (
    <div className="min-h-screen selection:bg-brand-accent/30 relative">
      {/* Global Background Overlay */}
      <div className="fixed inset-0 z-0 opacity-[0.03] pointer-events-none">
        <img 
          src="https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&q=80&w=2000" 
          className="w-full h-full object-cover"
          alt="London Background"
        />
      </div>
      
      {/* Navigation */}
      <nav className="fixed w-full z-50 glass border-b border-brand-primary/5">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-10">
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-2xl font-display font-black text-brand-primary tracking-tighter"
            >
              GRETA<span className="text-brand-accent">_</span>
            </motion.div>
            <div className="hidden lg:flex gap-8 text-[13px] font-semibold uppercase tracking-widest text-slate-500">
              <a href="#about" className="hover:text-brand-primary transition-colors">{t.nav.about}</a>
              <a href="#exercises" className="hover:text-brand-primary transition-colors">{t.nav.exercises}</a>
              <a href="#reviews" className="hover:text-brand-primary transition-colors">{t.nav.reviews}</a>
              <a href="#speaking" className="hover:text-brand-primary transition-colors">{t.nav.speaking}</a>
            </div>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="flex bg-slate-100/50 p-1 rounded-full border border-slate-200/50 backdrop-blur-sm">
              {(['en', 'it'] as const).map((l) => (
                <button 
                  key={l}
                  onClick={() => setLang(l)}
                  className={`px-4 py-1.5 rounded-full text-[10px] font-black tracking-widest transition-all ${lang === l ? 'bg-white text-brand-primary shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
                >
                  {l.toUpperCase()}
                </button>
              ))}
            </div>

            <a 
              href="https://app.edcafe.ai/chatbots/69afdb45a4311fc94b8b283c"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-2.5 bg-brand-primary text-white rounded-full text-xs font-bold uppercase tracking-widest hover:scale-105 transition-all shadow-xl shadow-brand-primary/10"
            >
              Start Practice
            </a>
          </div>
        </div>
      </nav>

      <main>
        {/* Advanced Hero Section */}
        <section className="relative min-h-[60vh] flex items-center pt-16 overflow-hidden">
          {/* Ambient Background */}
          <div className="absolute inset-0 z-0">
            <div className="absolute top-0 -left-10 w-[250px] h-[250px] bg-indigo-500/10 rounded-full blur-[80px]"></div>
            <div className="absolute bottom-0 -right-10 w-[250px] h-[250px] bg-cyan-500/10 rounded-full blur-[80px]"></div>
          </div>

          <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-8 items-center relative z-10 w-full">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 rounded-full border border-white/10 mb-4 backdrop-blur-md">
                <div className="w-1.5 h-1.5 rounded-full bg-brand-accent animate-pulse"></div>
                <span className="text-[8px] font-black uppercase tracking-[0.2em] text-slate-400">
                  {t.hero.badge}
                </span>
              </div>
              <h1 className="text-4xl lg:text-7xl leading-tight mb-4 tracking-tight">
                {t.hero.title} <br/>
                <span className="text-gradient leading-relaxed">{t.hero.name}</span>
              </h1>
              <p className="text-base text-slate-400 mb-8 max-w-sm leading-relaxed font-medium">
                {t.hero.description}
              </p>
              <div className="flex flex-wrap gap-3">
                <a 
                  href="#exercises"
                  className="px-6 py-3 bg-brand-primary text-white rounded-lg font-black text-[10px] uppercase tracking-widest shadow-lg shadow-brand-primary/20 hover:-translate-y-0.5 transition-all"
                >
                  {t.hero.ctaExercises}
                </a>
                <a 
                  href="https://app.edcafe.ai/chatbots/69afdb45a4311fc94b8b283c"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 bg-white/5 border border-white/10 rounded-lg font-black text-[10px] uppercase tracking-widest text-white backdrop-blur-md hover:bg-white/10 transition-all"
                >
                  {t.hero.ctaAI}
                </a>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="relative"
            >
              <div className="relative z-10 aspect-[4/5] w-full max-w-[320px] mx-auto group">
                <div className="absolute inset-0 bg-brand-primary/10 rounded-2xl rotate-2"></div>
                <div className="relative h-full rounded-2xl overflow-hidden border border-white/10 shadow-xl">
                  <img 
                    src="/assets/greta.jpg" 
                    alt="Greta Tacchini"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Bento Board Section */}
        <section id="about" className="py-16 bg-[#0a0f1d] relative">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-12 items-center mb-10">
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <div className="flex items-center gap-2 mb-3">
                  <div className="h-[1px] w-6 bg-brand-accent"></div>
                  <span className="text-[9px] font-black uppercase tracking-[0.3em] text-brand-accent">{t.about.tag}</span>
                </div>
                <h2 className="text-3xl lg:text-4xl font-black mb-4 leading-tight">
                  {t.about.title}
                </h2>
                <p className="text-lg text-slate-400 font-light leading-relaxed mb-6">
                  {t.about.description}
                </p>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="p-5 rounded-xl glass-card">
                    <div className="w-8 h-8 rounded-lg bg-indigo-500/20 text-indigo-400 flex items-center justify-center mb-3">
                      <CheckCircle2 size={18} />
                    </div>
                    <h4 className="text-base font-bold mb-1">{t.about.card1Title}</h4>
                    <p className="text-xs text-slate-500">{t.about.card1Desc}</p>
                  </div>
                  <div className="p-5 rounded-xl glass-card">
                    <div className="w-8 h-8 rounded-lg bg-cyan-500/20 text-cyan-400 flex items-center justify-center mb-3">
                      <MessageSquare size={18} />
                    </div>
                    <h4 className="text-base font-bold mb-1">{t.about.card2Title}</h4>
                    <p className="text-xs text-slate-500">{t.about.card2Desc}</p>
                  </div>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="relative aspect-video glass-card rounded-2xl overflow-hidden p-1 max-w-md mx-auto lg:mx-0"
              >
                <div className="w-full h-full rounded-xl overflow-hidden">
                  <img 
                    src="/assets/greta.jpg" 
                    alt="Learning English"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Interactive Exercises */}
        <section id="exercises" className="py-16 bg-brand-bg relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
              <div className="max-w-xl">
                <div className="flex items-center gap-2 mb-3">
                  <BookOpen className="text-brand-accent" size={18} />
                  <span className="text-[9px] font-black uppercase tracking-[0.3em] text-brand-secondary">{t.exercises.tag}</span>
                </div>
                <h2 className="text-3xl lg:text-4xl font-black text-white mb-4 uppercase tracking-tight">{t.exercises.title}</h2>
                <div className="flex flex-wrap gap-3 mb-6">
                  {[
                    { id: 'All', label: t.exercises.categories.all },
                    { id: 'Video', label: t.exercises.categories.video },
                    { id: 'Image', label: t.exercises.categories.image },
                    { id: 'Test', label: t.exercises.categories.test }
                  ].map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.id as any)}
                      className={`px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${
                        selectedCategory === cat.id 
                          ? 'bg-brand-accent text-brand-bg shadow-lg' 
                          : 'bg-white/5 text-white/60 hover:bg-white/10'
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
                <p className="text-base text-slate-400 font-medium">
                  {t.exercises.description} <span className="text-brand-primary">{t.exercises.focus}</span>
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-5">
              {EXERCISES
                .filter(ex => selectedCategory === 'All' || ex.category === selectedCategory)
                .map((ex, i) => (
                <motion.div
                  key={ex.id}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                >
                  <ExerciseCard exercise={ex} t={t.exercises} />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Student Testimonials */}
        <section id="reviews" className="py-16 bg-brand-bg relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-5xl font-black mb-3">{t.reviews.title}</h2>
              <div className="h-0.5 w-12 bg-brand-accent mx-auto rounded-full"></div>
            </div>
            
            <div className="grid md:grid-cols-3 gap-5">
              {t.reviews.data.map((review, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="glass-card p-6 rounded-2xl group"
                >
                  <div className="mb-4 flex gap-1">
                    {[...Array(review.stars)].map((_, i) => <Star key={i} size={12} className="fill-brand-accent text-brand-accent" />)}
                  </div>
                  <blockquote className="text-base text-slate-300 font-light leading-relaxed mb-6">
                    "{review.text}"
                  </blockquote>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center font-black text-brand-primary text-xs">
                      {review.name[0]}
                    </div>
                    <div>
                      <div className="font-bold text-white text-xs">{review.name}</div>
                      <div className="text-[8px] uppercase tracking-widest text-slate-500 font-black">{review.role}</div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Cinematic CTA */}
        <section id="speaking" className="py-16 bg-brand-primary relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(242,125,38,0.1),transparent)]"></div>
          <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl lg:text-6xl font-black text-white mb-6 leading-tight">
                {t.cta.title}
              </h2>
              <p className="text-lg text-white/70 font-light mb-10 max-w-2xl mx-auto leading-relaxed">
                {t.cta.description}
              </p>
              <a 
                href="https://app.edcafe.ai/chatbots/69afdb45a4311fc94b8b283c"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center gap-3 px-8 py-4 bg-white text-brand-primary rounded-full font-black text-base hover:scale-105 transition-all shadow-xl shadow-white/5 overflow-hidden"
              >
                <span className="relative z-10">{t.cta.button}</span>
                <MessageSquare size={20} className="relative z-10" />
              </a>
            </motion.div>
          </div>
        </section>
      </main>

      <footer className="bg-white py-20 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row justify-between items-center gap-12">
          <div className="text-3xl font-display font-black text-brand-primary">GRETA<span className="text-brand-accent">_</span></div>
          <div className="text-sm font-medium text-slate-400">
            © 2026 Greta Tacchini. {t.footer.rights}
          </div>
          <div className="flex gap-10 text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">
            <a href="#" className="hover:text-brand-primary transition-colors">Instagram</a>
            <a href="#" className="hover:text-brand-primary transition-colors">Contact</a>
            <a href="#" className="hover:text-brand-primary transition-colors">Privacy</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

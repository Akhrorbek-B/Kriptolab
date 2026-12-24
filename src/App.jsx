import React, { Suspense, lazy, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CourseRoadmap from './components/Course/CourseRoadmap';
import ErrorBoundary from './components/ErrorBoundary';
import { useLanguage } from './context/languageStore';
import useHashRoute from './hooks/useHashRoute';
import {
  Lock, Binary, KeyRound, Fingerprint, SlidersHorizontal,
} from 'lucide-react';

// Bo'limlar faqat kerak bo'lganda yuklanadi (code-splitting) — birinchi ochilish tezlashadi.
const CoursePage = lazy(() => import('./components/Course/CoursePage'));
const CaesarCipher = lazy(() => import('./components/Classical/CaesarCipher'));
const VigenereCipher = lazy(() => import('./components/Classical/VigenereCipher'));
const AffineCipher = lazy(() => import('./components/Classical/AffineCipher'));
const PlayfairCipher = lazy(() => import('./components/Classical/PlayfairCipher'));
const RailFence = lazy(() => import('./components/Classical/RailFence'));
const EnigmaMini = lazy(() => import('./components/Classical/EnigmaMini'));
const AesVisualizer = lazy(() => import('./components/Modern/AesVisualizer'));
const CipherModes = lazy(() => import('./components/Modern/CipherModes'));
const RsaVisualizer = lazy(() => import('./components/Asymmetric/RsaVisualizer'));
const DiffieHellman = lazy(() => import('./components/Asymmetric/DiffieHellman'));
const EccConcept = lazy(() => import('./components/Asymmetric/EccConcept'));
const AvalancheVisualizer = lazy(() => import('./components/Hashing/AvalancheVisualizer'));
const DigitalSignature = lazy(() => import('./components/Hashing/DigitalSignature'));
const FrequencyTool = lazy(() => import('./components/Tools/FrequencyTool'));
const ConverterTool = lazy(() => import('./components/Tools/ConverterTool'));
const QuizArena = lazy(() => import('./components/Quiz/QuizArena'));
const CtfArena = lazy(() => import('./components/CTF/CtfArena'));
const TheoryModal = lazy(() => import('./components/Theory/TheoryModal'));
const Glossary = lazy(() => import('./components/Glossary/Glossary'));

function SectionLoader() {
  return (
    <div className="flex items-center justify-center py-24" role="status" aria-live="polite">
      <div className="w-8 h-8 rounded-full border-2 border-slate-800 border-t-cyan-500 animate-spin" />
      <span className="sr-only">Yuklanmoqda…</span>
    </div>
  );
}

// Bo'lim ichidagi tablar: jadval qatori ko'rinishida, faol tab qora
function SubTabs({ tabs, active, onChange }) {
  return (
    <div role="tablist" className="flex flex-wrap border-t border-l border-slate-50 font-mono text-xs">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          role="tab"
          aria-selected={active === tab.id}
          onClick={() => onChange(tab.id)}
          className={`px-3.5 py-2.5 border-r border-b border-slate-50 font-semibold ${
            active === tab.id ? 'bg-slate-50 text-[#f1f0ea]' : 'hover:bg-slate-800'
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}

// Bo'lim sarlavhasi: katta monospace sarlavha va ostida qora chiziq
function SectionHeader({ title, desc, children }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4 pb-5 border-b border-slate-50">
      <div className="flex flex-col gap-1.5">
        <h2 className="m-0 text-3xl sm:text-4xl font-extrabold leading-tight">{title}</h2>
        <p className="m-0 text-sm text-slate-500">{desc}</p>
      </div>
      {children}
    </div>
  );
}

export default function App() {
  const { t } = useLanguage();
  const [route, navigate] = useHashRoute();
  const [isTheoryOpen, setIsTheoryOpen] = useState(false);

  const activeTab = route.tab;
  const setActiveTab = (tab) => navigate(tab);
  const subOf = (tabs) => (tabs.some((x) => x.id === route.sub) ? route.sub : tabs[0].id);

  const classicalTabs = [
    { id: 'caesar', label: 'Sezar' },
    { id: 'vigenere', label: 'Vigenère' },
    { id: 'affine', label: 'Affin' },
    { id: 'playfair', label: 'Playfair' },
    { id: 'railfence', label: 'Rail Fence' },
    { id: 'enigma', label: 'Enigma' },
  ];

  const modernTabs = [
    { id: 'aes', label: 'AES Raundlari' },
    { id: 'modes', label: 'ECB vs CBC (Tux)' },
  ];

  const asymmetricTabs = [
    { id: 'rsa', label: 'RSA Kalkulyatori' },
    { id: 'dh', label: 'Diffie-Hellman' },
    { id: 'ecc', label: 'Elliptik (ECC)' },
  ];

  const hashingTabs = [
    { id: 'avalanche', label: "SHA-256 Ko'chki" },
    { id: 'signature', label: 'Raqamli Imzo' },
  ];

  const toolsTabs = [
    { id: 'frequency', label: 'Chastotaviy Tahlil' },
    { id: 'converter', label: 'Bin/Hex/Base64' },
  ];

  const classicalSubTab = subOf(classicalTabs);
  const modernSubTab = subOf(modernTabs);
  const asymmetricSubTab = subOf(asymmetricTabs);
  const hashingSubTab = subOf(hashingTabs);
  const toolsSubTab = subOf(toolsTabs);
  const knownTabs = ['home', 'course', 'classical', 'modern', 'asymmetric', 'hashing', 'tools', 'quiz', 'ctf', 'glossary'];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      
      {/* Navigation */}
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onOpenTheory={() => setIsTheoryOpen(true)} 
      />

      {/* Main Content */}
      <main id="main" tabIndex={-1} className="focus:outline-none flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
       <ErrorBoundary resetKey={`${route.tab}/${route.sub}`}>
       <Suspense fallback={<SectionLoader />}>

        {/* Home */}
        {(activeTab === 'home' || !knownTabs.includes(activeTab)) && (
          <Hero navigate={navigate}>
            <CourseRoadmap navigate={navigate} />
          </Hero>
        )}

        {/* Course — 0 dan o'quv kursi */}
        {activeTab === 'course' && (
          <CoursePage lessonId={route.sub} navigate={navigate} />
        )}

        {/* Classical Ciphers */}
        {activeTab === 'classical' && (
          <div className="space-y-6 section-enter">
            <SectionHeader
              title={t('app.classical.title')}
              desc={t('app.classical.desc')}
              icon={Lock}
              iconColor="from-amber-500 to-orange-600"
              accentColor="bg-gradient-to-r from-amber-500 to-transparent"
            >
              <SubTabs
                tabs={classicalTabs}
                active={classicalSubTab}
                onChange={(sub) => navigate('classical', sub)}
                color="amber"
              />
            </SectionHeader>

            <Suspense fallback={<SectionLoader />}>
            {classicalSubTab === 'caesar' && <CaesarCipher />}
            {classicalSubTab === 'vigenere' && <VigenereCipher />}
            {classicalSubTab === 'affine' && <AffineCipher />}
            {classicalSubTab === 'playfair' && <PlayfairCipher />}
            {classicalSubTab === 'railfence' && <RailFence />}
            {classicalSubTab === 'enigma' && <EnigmaMini />}
            </Suspense>
          </div>
        )}

        {/* Modern AES */}
        {activeTab === 'modern' && (
          <div className="space-y-6 section-enter">
            <SectionHeader
              title={t('app.modern.title')}
              desc={t('app.modern.desc')}
              icon={Binary}
              iconColor="from-cyan-500 to-blue-600"
              accentColor="bg-gradient-to-r from-cyan-500 to-transparent"
            >
              <SubTabs
                tabs={modernTabs}
                active={modernSubTab}
                onChange={(sub) => navigate('modern', sub)}
                color="cyan"
              />
            </SectionHeader>

            <Suspense fallback={<SectionLoader />}>
            {modernSubTab === 'aes' && <AesVisualizer />}
            {modernSubTab === 'modes' && <CipherModes />}
            </Suspense>
          </div>
        )}

        {/* Asymmetric */}
        {activeTab === 'asymmetric' && (
          <div className="space-y-6 section-enter">
            <SectionHeader
              title={t('app.asymmetric.title')}
              desc={t('app.asymmetric.desc')}
              icon={KeyRound}
              iconColor="from-purple-500 to-pink-600"
              accentColor="bg-gradient-to-r from-purple-500 to-transparent"
            >
              <SubTabs
                tabs={asymmetricTabs}
                active={asymmetricSubTab}
                onChange={(sub) => navigate('asymmetric', sub)}
                color="purple"
              />
            </SectionHeader>

            <Suspense fallback={<SectionLoader />}>
            {asymmetricSubTab === 'rsa' && <RsaVisualizer />}
            {asymmetricSubTab === 'dh' && <DiffieHellman />}
            {asymmetricSubTab === 'ecc' && <EccConcept />}
            </Suspense>
          </div>
        )}

        {/* Hashing */}
        {activeTab === 'hashing' && (
          <div className="space-y-6 section-enter">
            <SectionHeader
              title={t('app.hashing.title')}
              desc={t('app.hashing.desc')}
              icon={Fingerprint}
              iconColor="from-emerald-500 to-teal-600"
              accentColor="bg-gradient-to-r from-emerald-500 to-transparent"
            >
              <SubTabs
                tabs={hashingTabs}
                active={hashingSubTab}
                onChange={(sub) => navigate('hashing', sub)}
                color="emerald"
              />
            </SectionHeader>

            <Suspense fallback={<SectionLoader />}>
            {hashingSubTab === 'avalanche' && <AvalancheVisualizer />}
            {hashingSubTab === 'signature' && <DigitalSignature />}
            </Suspense>
          </div>
        )}

        {/* Tools */}
        {activeTab === 'tools' && (
          <div className="space-y-6 section-enter">
            <SectionHeader
              title={t('app.tools.title')}
              desc={t('app.tools.desc')}
              icon={SlidersHorizontal}
              iconColor="from-sky-500 to-indigo-600"
              accentColor="bg-gradient-to-r from-sky-500 to-transparent"
            >
              <SubTabs
                tabs={toolsTabs}
                active={toolsSubTab}
                onChange={(sub) => navigate('tools', sub)}
                color="sky"
              />
            </SectionHeader>

            <Suspense fallback={<SectionLoader />}>
            {toolsSubTab === 'frequency' && <FrequencyTool />}
            {toolsSubTab === 'converter' && <ConverterTool />}
            </Suspense>
          </div>
        )}

        {/* Quiz */}
        {activeTab === 'quiz' && (
          <div className="section-enter">
            <QuizArena navigate={navigate} />
          </div>
        )}

        {/* CTF Challenge Zone */}
        {activeTab === 'ctf' && (
          <div className="section-enter">
            <CtfArena navigate={navigate} />
          </div>
        )}

        {/* Glossary */}
        {activeTab === 'glossary' && <Glossary navigate={navigate} />}

       </Suspense>
       </ErrorBoundary>
      </main>

      {/* Theory Modal */}
      {isTheoryOpen && (
        <Suspense fallback={null}>
          <TheoryModal isOpen onClose={() => setIsTheoryOpen(false)} />
        </Suspense>
      )}

      <footer className="border-t border-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-wrap gap-x-16 gap-y-8 justify-between">
          <div className="flex flex-col gap-2 max-w-xs">
            <span className="font-mono font-extrabold text-lg tracking-tight">KriptoLab</span>
            <p className="m-0 text-sm text-slate-500">O'zbek tilidagi bepul kriptografiya qo'llanmasi. Ochiq manba, ro'yxatdan o'tishsiz.</p>
          </div>
          <nav aria-label="Pastki menyu" className="grid grid-cols-2 sm:grid-cols-3 gap-x-10 gap-y-1">
            {[
              { label: "O'quv kursi", tab: 'course' },
              { label: 'Klassik shifrlar', tab: 'classical' },
              { label: 'AES va rejimlar', tab: 'modern' },
              { label: 'Ochiq kalit', tab: 'asymmetric' },
              { label: 'Xesh va imzo', tab: 'hashing' },
              { label: 'Qurollar', tab: 'tools' },
              { label: 'Viktorina', tab: 'quiz' },
              { label: 'CTF Arena', tab: 'ctf' },
              { label: "Lug'at", tab: 'glossary' },
            ].map((item) => (
              <button
                key={item.tab}
                onClick={() => setActiveTab(item.tab)}
                className="text-left font-mono text-xs text-slate-500 hover:text-white underline-offset-4 hover:underline py-1.5"
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
        <div className="border-t border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 font-mono text-xs text-slate-500">
            KriptoLab · ta'lim maqsadlari uchun · {new Date().getFullYear()}
          </div>
        </div>
      </footer>
    </div>
  );
}

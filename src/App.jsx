import { useEffect } from 'react';
import Header from './components/Header.jsx';
import Tabs from './components/Tabs.jsx';
import HomeView from './components/views/HomeView.jsx';
import QuizView from './components/views/QuizView.jsx';
import CardsView from './components/views/CardsView.jsx';
import DrillsView from './components/views/DrillsView.jsx';
import MockView from './components/views/MockView.jsx';
import PracticalView from './components/views/PracticalView.jsx';
import VivaView from './components/views/VivaView.jsx';
import SoapView from './components/views/SoapView.jsx';
import PalpationView from './components/views/PalpationView.jsx';
import RangesView from './components/views/RangesView.jsx';
import Footer from './components/Footer.jsx';
import { startApp } from './engine/app.js';

/* The layout is rendered once by React; the engine then wires up all the interactive behaviour.
   App holds no React state, so React never re-renders over the engine's DOM updates. */
export default function App() {
  useEffect(() => { startApp(); }, []);
  return (
    <>
      <Header />
      <Tabs />
      <main>
        <HomeView />
        <QuizView />
        <CardsView />
        <DrillsView />
        <MockView />
        <PracticalView />
        <VivaView />
        <SoapView />
        <PalpationView />
        <RangesView />
      </main>
      <Footer />
    </>
  );
}

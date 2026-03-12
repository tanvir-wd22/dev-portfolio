import Banner from './components/Banner';
import Header from './components/Header';
import Experience from './components/Experience';
import Project from './components/Project';
import Contact from './components/Contact';
import Archive from './components/Archive';
import Skills from './components/Skills';

function App() {
  return (
    <main className="min-h-screen bg-slate-900 text-slate-300">
      <Header></Header>
      <Banner></Banner>
      <Skills></Skills>
      <Experience></Experience>
      <Project></Project>
      <Archive></Archive>
      <Contact></Contact>
    </main>
  );
}

export default App;

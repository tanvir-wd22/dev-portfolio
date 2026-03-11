import About from './components/About';
import Banner from './components/Banner';
import Header from './components/Header';
import Experience from './components/Experience';
import Project from './components/Project';
import Contact from './components/Contact';
import Archive from './components/Archive';

function App() {
  return (
    <main className="min-h-screen bg-slate-900 text-slate-300">
      <Header></Header>
      <Banner></Banner>
      <About></About>
      <Experience></Experience>
      <Project></Project>
      <Archive></Archive>
      <Contact></Contact>
    </main>
  );
}

export default App;

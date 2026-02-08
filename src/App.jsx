import './App.css'
import BgWeather from './components/bgWeather';
import NavBar from './components/NavBar';
import MainSection from './components/MainSection';
import Footer from './components/footer'

function App() {
  return (
    <>
      {/* navbar component here */};
      <NavBar />

      {/* bgWeather component here */};
      <BgWeather />

      {/* main section component here */};
      <MainSection />

      {/* footer component here  */}
      <Footer />
    </>
  )
}
export default App;
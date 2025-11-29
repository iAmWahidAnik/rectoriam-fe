import './App.css'
import Navbar from './components/common/Header/navBar/Navbar'
import Footer from './components/home/footer/Footer'
import InvestBanner from './components/home/investBanner/InvestBanner'
import Investment from './components/home/investment/Investment'
import Slider from './components/home/slider/Slider'
import Sponsor from './components/home/sponsor/Sponsor'
import WhyChoose from './components/home/whyChoose/WhyChoose'

function App() {

  return (
    <div>
      <div className='max-w-7xl mx-auto'>
        <Navbar></Navbar>
        <Slider></Slider>
        <WhyChoose></WhyChoose>
        <Sponsor></Sponsor>
        <Investment></Investment>
      </div>
      <InvestBanner></InvestBanner>
      <div className='bg-[#0A142F] text-white p-20 mt-24'>
        <Footer></Footer>
      </div>
    </div>
  )
}

export default App

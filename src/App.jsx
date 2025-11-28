import './App.css'
import Navbar from './components/common/Header/navBar/Navbar'
import Investment from './components/home/investment/Investment'
import Slider from './components/home/slider/Slider'
import Sponsor from './components/home/sponsor/Sponsor'
import WhyChoose from './components/home/whyChoose/WhyChoose'

function App() {

  return (
    <div className='max-w-7xl mx-auto'>
      <Navbar></Navbar>
      <Slider></Slider>
      <WhyChoose></WhyChoose>
      <Sponsor></Sponsor>
      <Investment></Investment>
    </div>
  )
}

export default App

import React from 'react'
import './app.scss';
import HomePage from './pages/HomePage';
import About from './pages/About';
import Products from './pages/Products';
import { Route, Routes } from 'react-router-dom';
import OurProducts from './pages/OurProducts';
import LifeAtArbiSoft from './pages/LifeAtArbiSoft';
import WhoWeWorkWith from './pages/WhoWeWorkWith';
import Testinomials from './pages/TestinomialsPage';
import Blog from './pages/Blog';
import ExpertInsights from './pages/ExpertInsights';
import EngagementModalPage from './pages/EngagementModalPage';
import ContactUs from './pages/ContactUs';
const App = () => {
  return (
    <div>

      <Routes>
        <Route path='/' element={<HomePage />}>
        </Route>
        <Route path='/about' element={<About />}>
        </Route>
        <Route path='/case-studies' element={<Products />}>
        </Route>

        <Route path='/products' element={<OurProducts />}></Route>
        <Route path='/industries' element={<WhoWeWorkWith />}> </Route >
     
        <Route path='/life-at-arbisoft' element={<LifeAtArbiSoft />}></Route>
      <Route path='/testinomials' element={<Testinomials/>}></Route>
      <Route path='/blog' element={<Blog/>}></Route>
<Route path='/expert-insights-for-media' element={<ExpertInsights/>}></Route>
<Route path='/contact-us' element={<ContactUs />}></Route>
<Route path='/engagement-model' element={<EngagementModalPage />}></Route>
      </Routes> 


    </div>
  )
}

export default App

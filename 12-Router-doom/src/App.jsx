import React from 'react'
// React Router bileşenlerini mutlaka import etmelisin
import { Routes, Route } from 'react-router-dom'

// Sayfa bileşenlerini içe aktarıyoruz
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Product from './pages/Product'
import NotFoundPage from './pages/NotFoundPage'
import Employeeabıut from './pages/Employeeabıut'
import Companyabout from './pages/Companyabout'
import Productdetails from './pages/Productdetails'
// Header bileşenini import etmeyi unutma (Dosya yoluna göre düzenle)
import Header from './components/Header'

function App() {
  return (
    <div>
      {/* Her sayfada sabit duracak olan Header */}
      <Header />

      <Routes>
        {/* Ana Sayfa */}
        <Route path='/' element={<Home />} />

        {/* İç İçe (Nested) Rotalar: About sayfası */}
        <Route path='/about' element={<About />} >
          <Route path='employee' element={<Employeeabıut />} />
          <Route path='company' element={<Companyabout />} />
        </Route>

        {/* Diğer Sayfalar */}
        <Route path='/contact' element={<Contact />} />
        <Route path='/product' element={<Product />} />

        {/* Dinamik Parametreli Detay Sayfası */}
        <Route path='/productdetails/:id' element={<Productdetails />} />

        {/* Tanımsız URL'ler için 404 Sayfası */}
        <Route path='/*' element={<NotFoundPage />} />
      </Routes>
    </div>
  )
}

export default App
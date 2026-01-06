import React from 'react'
import {BrowserRouter, Route, Routes} from 'react-router-dom'
import Home from './components/Home'
import Aboutus from './components/aboutus'

export default function Routerlist() {
  return (
    <div>
        <BrowserRouter>
        <Routes>
            <Route path="" element={<Home />} />
            <Route path="/aboutus" element={<Aboutus/>} />
           
            
        </Routes>
        </BrowserRouter>
    </div>
  )
}

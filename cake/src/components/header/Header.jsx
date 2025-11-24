import React from 'react'
import './header.css'
import dro from '../../assets/1.png'
import ali from '../../assets/2.png'

function Header() {
  return (
    <div className='header1'>
      <div className='pustoi'></div>
      <img className='back' src={dro} alt="" />
      <h1>Сладкий сундук</h1>
      <img className='icon' src={ali} alt="" />
      <p className='par'>Бишкек</p>
      {/* <img className='phone' src={han} alt="" /> */}
      <p className='graph'>+996 (708)54-64-03</p>
    </div>
  )
}

export default Header
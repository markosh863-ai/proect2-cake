import React from 'react'
import './section.css'
import barry from '../../assets/3.png'
import barry1 from '../../assets/5.png'
import Group1 from '../../assets/4.png'

function Section() {
  return (
    <div className='section1'>
      <button className='btn'>вкуснейшие</button>
      <h1>Пирожные и капкейки <br />от 150 ₽/шт. с доставкой <br />по Санкт Петербургу</h1>
      <p className='text'>Приготовим за 3 часа в день заказа. <br />Доставка на авто в холодильнике.</p>
      <button className='btn1'>Перейти в каталог</button>
      <p className='text1'>9 различных <br />видов на выбор</p>
      <img className='logo' src={barry} alt="" />
      <img className='logo1' src={barry1} alt="" />
      <img className='logo2' src={Group1} alt="" />
    </div>
  )
}

export default Section
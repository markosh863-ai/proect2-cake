import React from 'react'
import './section3.css'
import kartina from '../../assets/01 1.png'
import kartina2 from '../../assets/02 1.png'
import kartina0 from '../../assets/phone 1.png'
import mini from '../../assets/berry.png'
import mini2 from '../../assets/leaf.png'

function Section3() {
  return (
    <div className='section3'>
      <img className='new-logo' src={kartina} alt="" />
      <div className='mid'>
        <img className='mini3' src={mini} alt="" />
        <img className='mini4' src={mini2} alt="" />
        <img className='midle' src={kartina0} alt="" />
        <button className='butt'>Не нашли то что нужно?</button>
        <p className='price'>Приготовим заказ <br /> любой сложности <br />
          по фото или эскизу</p>
        <p className='price1'>Загрузите фотографию или эскиз капкейков
          <br /> и мы рассчитаем стоимость за 30 минут</p>
        <button className='butt1'>Загрузить фотографию</button>
        <img className='new-img' src={kartina2} alt="" />
      </div>
    </div>
  )
}

export default Section3
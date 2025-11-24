import React from 'react'
import './section6.css'
import a1 from '../../assets/999.png'
import a2 from '../../assets/111.png'
import a3 from '../../assets/222.png'
import a4 from '../../assets/333.png'
import a5 from '../../assets/444.png'
import a6 from '../../assets/555.png'
import a7 from '../../assets/666.png'
import a8 from '../../assets/777.png'
import a9 from '../../assets/888.png'

function Section6() {
  return (
    <div className='section6'>
      <h3>Сделали более 3.000 заказов за 2 года</h3>
      <p>Посмотрите фото реальных заказов из нашего instagram</p>
      <div className="photo">
        <img src={a1} alt="" />
        <img src={a2} alt="" />
        <img src={a3} alt="" />
        <img src={a4} alt="" />
        <img src={a5} alt="" />
        <img src={a6} alt="" />
        <img src={a7} alt="" />
        <img src={a8} alt="" />
        <img src={a9} alt="" />
      </div>
    </div>
  )
}

export default Section6

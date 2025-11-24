import React from 'react'
import './section2.css'
import { allData } from './Data'
import chery from '../../assets/6.png'
import list from '../../assets/7.png'
import list1 from '../../assets/8.png'

function Section2() {
  return (
    <div className='section2'>
        <h1 className='first'>Для любых событий и дорогих вам людей </h1>
        <div className='ground'>
        {
          allData.map((pro)=>{
            return(
              <div className='end'>
                <img className='old' src={pro.image} alt="" />
                <h1 className='title'>{pro.title}</h1>
                <p className='hei'>{pro.text}</p>
                <p className='hello'>{pro.text2}</p>
                <button>Заказать</button>
              </div>
            )
          })
        }
        <div className='position'>
          <img className='chery' src={chery} alt="" />
          <img className='list' src={list} alt="" />
          <img className='list1' src={list1} alt="" />
        </div>
        </div>
    </div>
  )
}

export default Section2
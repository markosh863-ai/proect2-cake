import React from 'react'
import './section4.css'
import foto from '../../assets/woman.png'

function Section4() {
  return (
    <div className='section4'>
      <button className='button'>Кто будет готовить?</button>
      <p  className='br'>Лично приготовлю <br /> 
и всё красиво упакую <br /> 
для вашего события</p>
      <ul>
        <li>Проконсультирую по выбору капкейков <br />
и придумаю нестандартную идею</li>
        <li>Приготовлю капкейки для вашего события, <br /> 
которые обязательно всем понравятся </li>
        <li>Аккуратно и красиво всё упакую, если <br /> 
вы хотите сделать приятный подарок</li>
      </ul>
      <button className='button2'>Задать вопрос Юлии</button>
      <div className='thirth'>
        <img className='fourth' src={foto} alt="" />
      </div>
    </div>
  )
}

export default Section4
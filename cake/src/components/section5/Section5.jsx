import React from 'react'
import './section5.css'
import person from '../../assets/01 1.png'
import lasttwo from '../../assets/img1.png'
// import leaf from '../../assets/.png'
import women6 from '../../assets/img.png'
// import person2 from '../../assets/02 1.png'
import person3 from '../../assets/02 1.png'


function Section5() {
  return (
    <div className='web'>
      <img className='last-one' src={person} alt="" />
      <h1 className='read'>Почитайте отзывы довольных клиентов</h1>
      {/* <img className='last-leaf' src={leaf} alt="" /> */}
      <div className='web2'>
        <img className='women5' src={lasttwo} alt="" />
        <p className='elena'>Елена Демидова</p>
        <p className='sank'>Санкт-Петурбург</p>
      </div>
      <div className='web3'>
        {/* <img className='none' src={person2} alt="" /> */}
        <p className='zapi'>''</p>
        <h1 className='paragraph'>«Результат дико порадовал, <br /> друзья были в восторге»</h1>
        <p className='paragraph2'>«Заказала капкейки, как подарок на новый год. Делать <br />
          заказ было легко и приятно, ну а результат дико <br />
          порадовал, друзья были в восторге. И оформление, <br />
          и на вкус капкейки были просто замечательные. <br />
          Обязательно буду заказывать еще Уже строю планы, <br />
          чтобы попробовать все начинки. Они восхитительны! <br />
          Даже кушать было жалко, такая красота!</p>
        <a href="">Читать отзыв полностью</a>
        <img src={women6} alt="" />
        <p className='paragraph3'>Ирина Ларионова</p>
        <p className='paragraph4'>Санкт-Петербург</p>
      </div>
      <div>
        <img className='new-img1' src={person3} alt="" />
      </div>
    </div>
  )
}

export default Section5
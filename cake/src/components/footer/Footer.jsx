import React from 'react'
import './footer.css'
import a11 from '../../assets/01 1.png'

function Footer() {
  return (
    <div className="footer">
      <div className="cloud">
           <img className='last-one1' src={a11} alt="" />
      </div>

      <div className="order-box">
        <h2>Чтобы сделать заказ, укажите ваш телефон</h2>
        <p>Мы перезвоним в течение 15 минут, чтобы уточнить ваши пожелания</p>

        <div className="input-area">
          <input type="text" placeholder="📞 Номер телефона" />
          <button>Сделать заказ</button>
        </div>

        <small>
          Нажимая на кнопку, вы соглашаетесь с{' '}
          <a href="#">условиями обработки персональных данных</a>
        </small>
      </div>

      <footer>
        <p>Соглашение на обработку данных | Служба поддержки | Политика конфиденциальности</p>
        <p>© Пекарня.ру, 2025 | Индивидуальный предприниматель ИНН 0000000000</p>
      </footer>
    </div>
  )
}

export default Footer

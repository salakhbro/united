import { useState } from 'react'
import logo from './assets/image.png';
import dog from './assets/dog.png';
import "./App.css";

function App() {
  const [count, setCount] = useState(416000)
  return (
    <>
      <header>
        <div className="image">
          <img src={logo} className='logo' alt="this is a picture" loading='lazy' />
          <h1 className='happy'>Happy Pet</h1>
        </div>
        <nav>
          <ul className='header-ul'>
            <li><a href="#" className='active'>Главная</a></li>
            <li><a href="#">Друзья</a></li>
            <li><a href="#">О сервисе</a></li>
            <li><a href="#">Контакты</a></li>
          </ul>
        </nav>
        <section className="container">
          <div className="cart-icon">
            <i className="fa-solid fa-cart-shopping"></i>
          </div>
          <select className='select-op'>
            <option>{count} so'm</option>
            <option>499,000 so’m</option>
            <option>469,000 so’m</option>
            <option>489,000 so’m</option>
          </select>
        </section>
      </header>

      <section className='footer'>
        <div className='footrs'>
        <div>
          <h1 className='drug'>Твой новый друг <br />с доставкой на дом</h1>
          <p className='onlayn'>Онлайн-магазин домашных жывотных <br />
            удобное решение, когда лень выходить <br />
            из дома</p>
        </div>
        <div className="bttns">
          <button className="posmot" onClick={() => setCount(count +1)}>Посмотреть друзей</button>
        </div>
        </div>
        <div className="dogs">
            <img src={dog} className='dog' alt="this is a picture" loading='lazy' />
        </div>
      </section>
    </>
  )
}

export default App

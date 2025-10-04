import React from 'react'
import { Link } from 'react-router-dom'
import { IoIosBasket } from "react-icons/io";
import { IoIosNutrition } from "react-icons/io";
import { IoIosAirplane } from "react-icons/io";
import { PiDropBold } from "react-icons/pi";
import QR from "../../assets/WhatsApp Image 2025-09-15 at 15.42.20.jpeg"
import './dostavka.scss'

function Dostavka() {
  return (
    <section className="dostavka">
      <div className="dostavka-header">
         <div className='lera'>
          <h4 style={{color:'grey'}}>главная</h4>
          <h4 style={{color:'black'}}> Доставка</h4>
        </div>
        <h1>Доставка</h1>
        <p>
          Доставку заказов мы доверяем только проверенным, опытным и вежливым курьерам.
          Если это ваш первый заказ, пожалуйста, возьмите трубку после отправки заказа, чтобы мы смогли его подтвердить. Начиная со второго заказа мы будем без лишних звонков информировать вас о статусе заказа по SMS.
          Наша диспетчерская служба работает с 8 утра до 9 вечера.
        </p>
      </div>

      <h3 className="dostavka-subtitle">
        Стоимость доставки
      </h3>
      <div>


        <div class="cards">
          <div class="card gray">
            <p class="subtitle">Зона 1 *</p>
            <h2 class="value">290 ₽</h2>
          </div>

          <div class="card gray">
            <p class="subtitle">Зона 2 *</p>
            <h2 class="value bold">490 ₽</h2>
          </div>

          <div class="card orange">
            <p style={{ color: 'orange' }} class="subtitle orange-text">При заказе от 7 000 ₽</p>
            <h2 style={{ color: 'orange' }} class="value orange-text bold">Бесплатно</h2>
          </div>
        </div>

        <div>
          <h3>* 2 500 ₽ — сумма минимального заказа для осуществления доставки (с зонами 1 и 2 вы можете ознакомиться ниже)</h3>
        </div>

        <div>
          {
            <div class="map-block">
              <h1>Зона освоенная нашими курьерами</h1>
              <div className=' img, iframe '>
                <img src="https://static.2gis.com/i/10658.png" alt="" />
              </div>
            </div>}

        </div>

        <div class="asu">
          <h2>Остались вопросы?</h2>
          <p>Если вы не нашли ответ на свой вопрос, опишите его здесь.</p>

          <form>
            <label for="name">Имя <span>*</span></label>
            <input type="text" id="name" placeholder="Как к вам обращаться?" required />

            <label for="email">Email <span>*</span></label>
            <input type="email" id="email" placeholder="Введите ваш email" required />

            <label for="message">Вопрос <span>*</span></label>
            <textarea id="message" placeholder="Опишите ваш вопрос здесь" required></textarea>

            <button type="submit">Отправить вопрос</button>
          </form>
        </div>
      </div>

      <div>
        <div className='lll'>
          <div className='lll-1'>
            <div>
              <p>
                В приложении <br />
                все удобнее
              </p>


              <div className='lll-2'>
                <div className='lll-3'>
                  <p>
                    Отслеживай доставку, повторяй старые заказы, получай <br />
                    уведомления о спецпредложениях мгновенно.
                  </p>
                </div>



                <div className='lll-4'>
                  <div className='qr'>

                    <img src={QR} alt="" />
                  </div>
                  <div className='buttons-app'>
                    <button className='btn-4'>загрузите в <br />
                      App Store</button>
                    <button className='btn-4'>скачать в <br />
                      Google play</button>
                  </div>


                </div>
              </div>
            </div>
            <img className='phone' src="https://vlegko.ru/upload/iblock/a2b/z67363v0118az57l49qdsqmxooh2op7j/ef391f96-cbda-11ed-8859-24418cd4ee54_1d91506f-cbdd-11ed-8859-24418cd4ee54.jpg" alt="" />
          </div>
        </div>

        <div className='data'>
          <div className='data-card'>
            <div className='data-img'>
              <IoIosBasket />
            </div>
            <div className='text'>
              <h3>Широкий ассортимент</h3>
              <p> 1 000 натуральных и свежих продуктов</p>
            </div>
          </div>

          <div className='data-card'>
            <div className='data-img'>
              <IoIosNutrition />
            </div>

            <div className='text'>
              <h3>премиум продукт</h3>
              <p>отбираем лучшие продукты гарантируем качество.</p>
            </div>
          </div>

          <div className='data-card'>
            <div className='data-img'>
              <IoIosAirplane />

            </div>

            <div className='text'>
              <h3>оперативная доставка</h3>
              <p>бережно упаковываем и быстро достовляем.</p>
            </div>
          </div>

          <div className='carls-card'>
            <div className='carl-img'>
              <PiDropBold />
            </div>

            <div className='text'>
              <h3>отменный сервис</h3>
              <p>удобное приложение вежливые менеджеры.</p>
            </div>
          </div>

        </div>
      </div>

    </section>

  )
}

export default Dostavka
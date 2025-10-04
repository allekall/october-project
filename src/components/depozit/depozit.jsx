import React from 'react'
import { Link } from 'react-router-dom'
import { IoIosBasket } from "react-icons/io";
import { IoIosNutrition } from "react-icons/io";
import { IoIosAirplane } from "react-icons/io";
import { PiDropBold } from "react-icons/pi";
import QR from "../../assets/WhatsApp Image 2025-09-15 at 15.42.20.jpeg"
import './depozit.scss'

function Depozit() {
  return (
    <section className="depozit">
      <div className="depozit-header">

         <div className='lera'>
          <h4 style={{color:'grey'}}>главная</h4>
          <h4 style={{color:'black'}}> Депозит</h4>
        </div>
        <h1>Депозит</h1>
        <p>
          Совершайте покупки в MoscowFresh с выгодой! Наша система депозитов поможет сэкономить не только время, но и бюджет.
        </p>
      </div>

      <h3 className="depozit-subtitle">
        Условия по депозиту
      </h3>
      <div>


        <div class="cards">
          <div class="card gray">
            <p class="subtitle">Минимальная сумма</p>
            <p class="value">10 000 ₽</p>
          </div>

          <div class="card gray">
            <p class="subtitle">Бонус за депозит</p>
            <p class="value bold">Бесплатная доставка</p>
          </div>

          <div class="card orange">
            <p style={{ color:'orange'}}class="subtitle orange-text">При пополнении</p>
            <p style={{color:'orange'}} class="value orange-text bold">До 15% выгоды</p>
          </div>
        </div>




        <div class="dodo">
          <h1>Частые вопросы (FAQ)</h1>

          <div class="dodo-1">
            <h3>Сколько действует депозит?</h3>
            <p>
              Всё наши депозиты бессрочны, так что вы можете не волноваться об остатке на своём счёте, отправляясь в путешествие или занимаясь своими делами.
            </p>
          </div>

          <div class="dodo-1">
            <h3>Какая минимальная сумма депозита?</h3>
            <p>
              Минимальная сумма депозита - 10 000 ₽
            </p>
          </div>

          <div class="dodo-1">
            <h3>Как отследить остаток на депозите?</h3>
            <p>
              Вы можете отслеживать баланс депозита в личном кабинете на сайте.
            </p>
          </div>

          <div class="dodo-1">
            <h3>Как пополнить депозит?</h3>
            <p>
              Пополнить депозит можно любым удобным способом - наличными или картой курьеру либо онлайн. Просто сообщите оператору желаемую сумму пополнения и способ оплаты.
            </p>
          </div>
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

          <div className='data-card'>
            <div className='data-img'>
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

export default Depozit
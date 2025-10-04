import React from 'react'
import './service.scss'
import { PiAirplaneTiltBold, PiAppleLogoBold, PiHandshakeBold, PiMedalBold } from 'react-icons/pi'
import { IoIosBasket } from "react-icons/io";
import { IoIosNutrition } from "react-icons/io";
import { IoIosAirplane } from "react-icons/io";
import { PiDropBold } from "react-icons/pi";
import QR from "../../assets/WhatsApp Image 2025-09-15 at 15.42.20.jpeg"

function Service() {
  return (
    <div className="service">
      <div className="service-header">
        <div className='lera'>
          <h4 style={{color:'grey'}}>главная</h4>
          <h4 style={{color:'black'}}> о сервисе</h4>
        </div>
        <h1>О сервисе</h1>
        <p>
          Московфреш – это удобная доставка полезных и вкусных продуктов отборного качества.
          На Московфреш представлен полный ассортимент наиболее качественных продуктов и товаров,
          которые можно купить онлайн и получить в день заказа.
        </p>
      </div>
      <div>
        <h3 className="service-subtitle">
          ЗА ЧТО ТЫСЯЧИ КЛИЕНТОВ ВЫБИРАЮТ НАС КАЖДЫЙ ДЕНЬ
        </h3>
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

      <div class="dodo">
        <h1>Частые вопросы (FAQ)</h1>

        <div class="dodo-1">
          <h3>Какие у вас условия доставки?</h3>
          <p>
            Доставка в пределах МКАД всего за 290 рублей, а при сумме заказа более 5000 руб – бесплатно.<br />
            Мы осуществляем доставку по западу подмосковья, в другие районы за МКАД заказы доставляются<br />
            по согласованию с оператором, стоимость доставки в область составляет 30 рублей за каждый<br />
            километр от МКАД. После 20:00 мы принимаем заказы уже на завтра, а при заказе до 20:00 мы<br />
            доставим его в течение 2-3 часов в удобное для вас время.
          </p>
        </div>

        <div class="dodo-1">
          <h3>Каков размер минимального заказа?</h3>
          <p>
            Сумма минимального заказа на нашем сайте – 2500 руб. Плюс 290 руб – стоимость доставки.<br />
            А при заказе от 5000 руб. доставка будет для вас бесплатна.<br />
          </p>
        </div>

        <div class="dodo-1">
          <h3>Как вообще это работает?</h3>
          <p>
            Вы оформляете заказ на нашем сайте, после чего мы выбираем самые лучшие продукты по вашему заказу,<br />
            аккуратно упаковываем их и отправляем с нашим курьером. В течение трёх часов или в другое удобное<br />
            для вас время отбираем свежие продукты вручную и в указанный вами интервал времени, например с<br />
            9:00 до 12:00. Что намного проще, чем сходить на рынок самому, и намного вкуснее и полезнее,<br />
            чем покупать аналогичные продукты в магазине. Попробуйте – уверен, вам понравится, и мы<br />
            удивимся ещё не раз!
          </p>
        </div>

        <div class="dodo-1">
          <h3>Есть ли у вас самовывоз?</h3>
          <p>
            Вы можете приехать на один из центральных рынков Москвы и выбрать хорошие продукты на свой вкус<br />
            самостоятельно. Или доверить выбор нам, ведь мы уже знаем надёжных и честных поставщиков, умеем<br />
            выбирать самые свежие продукты из имеющегося ассортимента и доставлять их к дверям для вас.<br />
            Самовывоз у нас нет, так как у нас очень удобная доставка.<br />
          </p>
        </div>

        <div class="dodo-1">
          <h3>Как быстро вы привезёте продукты?</h3>
          <p>
            Мы доставляем заказ в точный часовой интервал в любое удобное время с 8 утра до 10 вечера,<br />
            быстро и вовремя. Если вы заказываете с 8 утра до 6 вечера, и доставка нужна как можно скорее,<br />
            наш курьер будет у вас уже через 2 часа с момента заказа.<br />
          </p>
        </div>

        <div class="dodo-1">
          <h3>Можно ли оплатить заказ картой?</h3>
          <p>
            Да, заказ можно оплатить банковской картой, введя после создания заказа все данные о оплате,<br />
            предоставленные платёжным сервисом “Яндекс.Касса”.<br />
          </p>
        </div>

        <div class="dodo-1">
          <h3>Что будет, если вы привезёте испорченный продукт?</h3>
          <p>
            Мы сотрудничаем с проверенными за годы работы поставщиками и по каждому заказу вручную<br />
            отбираем свежие продукты. Если же какой-то продукт тем не менее окажется ненадлежащего качества,<br />
            напишите нам на почту <b>client@moscowfresh.ru</b>, и мы вернём деньги или в течение нескольких<br />
            часов осуществим замену.<br />
          </p>
        </div>
      </div>



      <div class="question-form">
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



      <div>
        <div className='logo'>
          <div className='logo-1'>
            <div>

              <p>
                В приложении <br />
                все удобнее
              </p>


              <div className='logo-2'>
                <div className='logo-3'>
                  <p>
                    Отслеживай доставку, повторяй старые заказы, получай <br />
                    уведомления о спецпредложениях мгновенно.
                  </p>
                </div>



                <div className='logo-4'>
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
      </div>


      <div className='podpiska'>
        <PiAppleLogoBold className="icon" />
        <div className="title-row">
          <h1>Подписывайтесь на нашу рассылку</h1>
        </div>

        <h4>
          Мы будем присылать вам полезные советы и рецепты, оповещать о новых акциях,
          спецпредложениях и новинках.
        </h4>

        <div className="form-row">
          <input className='input' type="text" placeholder='Введите ваш email' />
          <button className='inputt'>Подписаться</button>
        </div>
      </div>
    </div>

  )
}

export default Service
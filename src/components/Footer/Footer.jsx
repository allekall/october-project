import React from 'react'
import './Footer.scss'
import { FaInstagram } from "react-icons/fa6";
import { FaApple } from "react-icons/fa";
import { SlSocialFacebook } from "react-icons/sl";
import { FaGooglePlay } from "react-icons/fa";
import QR from "../../assets/WhatsApp Image 2025-09-15 at 15.42.20.jpeg"



function Footer() {
  return (

    <div class="footer">

      {/* <!-- Верхняя часть футера --> */}

      <div class="footer-1">

        {/* <!-- Левая часть (логотип + контакты) --> */}

        <div class="footer-left">
          <li className='moscow'>MOSCOW <br />FRESH</li>
          <div>
            <li>8 (495) 120-18-41</li>
            <li>client@moscowfresh.ru</li>
          </div>
        </div>

        {/* <!-- Соцсети --> */}

        <div class="socials">
          <button className='lll'>

            <a href="https://www.instagram.com"><FaInstagram /></a>
          </button>
          <button className='lll'>

            <a href="https://www.facebook.com/?locale=ru_RU"> <SlSocialFacebook /></a>
          </button>

        </div>

        {/* <!-- Кнопки App Store и Google Play --> */}

        <div class="apps">
          <button className='lll'>

            <a href="https://www.apple.com/app-store/"><FaApple /></a>
            загрузите в <br />
            App store
          </button>
          <button className='lll'>
            <a href="https://play.google.com/store/games?hl=ru"><FaGooglePlay /></a>

            скачать в <br />
            Google play
          </button>
        </div>

        {/* <!-- QR-код --> */}

        <div class="qr">
          <img src={QR} alt="QR Code" />
        </div>
      </div>

      {/* <!-- Нижняя строка футера --> */}



      <ul class="footer-bottom">
        <li>© 2015-2020 ООО «MoscowFresh»</li>
        <div>
          <li>О сервисе</li>
          <li>Отзывы</li>
          <li>Доставка</li>
          <li>Депозит</li>
          <li>Пользовательское соглашение</li>
        </div>
      </ul>
    </div>



  )
}

export default Footer
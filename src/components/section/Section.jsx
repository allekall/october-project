import React,{useState, useEffect} from 'react'
import './section.scss'
import { TbShoppingCartDiscount } from "react-icons/tb";
import { FaArrowLeft } from "react-icons/fa";
import { FaArrowRight } from "react-icons/fa";
import { PiDropBold } from "react-icons/pi";
import { IoIosAirplane } from "react-icons/io"
import { IoIosNutrition } from "react-icons/io";
import { IoIosBasket } from "react-icons/io";
import { IoIosArrowBack } from "react-icons/io";
import { IoIosArrowForward } from "react-icons/io";
import { FaInstagram } from "react-icons/fa6";
import { AiOutlineCalendar } from "react-icons/ai";
import { PiAppleLogoBold } from "react-icons/pi";
import QR from "../../assets/qr.jpeg"
import Logo from '../Logo/Logo';
import apiClient from '../../axois/apiClient';

function Section() {

const [products, setProducts] = useState([]);

  useEffect(() => {
    apiClient.get("/product")
      .then((res) => setProducts(res.data))
      .catch((err) => console.error(err));
  }, []);




    return (
        <div>
            <div className='sec-1'>
                <img className='back' src="https://ir.ozone.ru/s3/multimedia-1-e/c1000/7774947662.jpg" alt="" />
                <div className='flex'>
                    <div className='user'>
                        <TbShoppingCartDiscount className='img' />
                        <p>
                            Долгожданная новинка!<br />
                            Только в MoscowFresh.
                        </p>
                    </div>
                    <p className='armenia'>
                    <a href="">Армения</a> 
                    </p>
                </div>

                <div className='info'>
                    <div className='TTT'>
                        <p>
                            Черешня розовая
                        </p>
                    </div>
                    <div className='aaa'>
                        <p>
                            240 ₽
                        </p>
                    </div>
                    <div className='era'>
                        <p>
                            Сладкая розовая черешня порадует вас <br /> своим ярким летним вкусом и сочными<br /> ягодками!
                            Черешня не только вкусная, но<br /> и полезная для организма, и вашего <br />настроения.
                        </p>
                    </div>

                    <div className='btns'>
                        <div>

                            <button className='btn-1'>
                                <AiOutlineCalendar /> Добавить в корзину</button>
                            <button className='btn-2'>Подробнее</button>
                        </div>
                        <div className='btn-3'>
                            <button><FaArrowLeft /></button>
                            <button><FaArrowRight /></button>
                        </div>
                      


                    </div>
                </div>
            </div>
            <div className='div'>
                <div className='div-card'>
                    <div className='div-img'>
                        <IoIosBasket />

                    </div>

                    <div className='texts'>
                        <h3>Широкий ассортимент</h3>
                        <p> 1 000 натуральных и свежих продуктов</p>
                    </div>
                </div>
                <div className='div-card'>
                    <div className='div-img'>
                        <IoIosNutrition />

                    </div>

                    <div className='texts'>
                        <h3>премиум продукт</h3>
                        <p>отбираем лучшие продукты</p>
                        <p>гарантируем качество.</p>
                    </div>
                </div>
                <div className='div-card'>
                    <div className='div-img'>
                        <IoIosAirplane />

                    </div>

                    <div className='texts'>
                        <h3>оперативная доставка</h3>
                        <p>бережно упаковываем</p>
                        <p>и быстро достовляем.</p>
                    </div>
                </div>
                <div className='div-card'>
                    <div className='div-img'>
                        <PiDropBold />
                    </div>

                    <div className='texts'>
                        <p>отменный сервис</p>
                        <p>удобное приложение</p>
                        <p>вежливые менеджеры.</p>
                    </div>
                </div>
            </div>

             
            <div className='info-button' style={{ display: "flex" }}>

                <div className='start-1'>
                    <p>
                        Сегодня особенно рекомендуем
                    </p>

                </div>
                <div className='start-2'>
                    <button><IoIosArrowBack /></button>
                    <button><IoIosArrowForward /></button>
                </div>
            </div>


<div className="card-container">
      {products.map((product) => (
        <div className="card" key={product.id}>
          <img src={product.image} alt={product.name} />
          <h3 className="card-name">{product.name}</h3>
          <p className="card-price">
            {product.price} ₽
            {product.discount && <span className="card-discount"> -{product.discount}%</span>}
          </p>
        </div>
      ))}
    </div>
            {/* <div className='startt'>
                <div className='card'>
                    <p className='skidka'>-45%</p>
                    <img src="https://www.kfc.kg/admin/files/medium/medium_6026.png" alt="" />
                    <h3>пучок редиски редики красн...</h3>
                    <p>250г</p>
                    <div>
                        <p>12 600 р</p>
                        <button>Добавить</button>
                    </div>
                </div>
                <div className='card'>
                    <p className='skidka'>-45%</p>
                    <img src="https://www.kfc.kg/admin/files/medium/medium_6026.png" alt="" />
                    <h3>пучок редиски редики красн...</h3>
                    <p>250г</p>
                    <div> */}
                        {/* <p>12 600 р</p>
                        <button>Добавить</button>
                    </div>
                </div>
                <div className='card'>
                    <p className='skidka'>-45%</p>
                    <img src="https://www.kfc.kg/admin/files/medium/medium_6026.png" alt="" />
                    <h3>пучок редиски редики красн...</h3>
                    <p>250г</p>
                    <div>
                        <p>12 600 р</p>
                        <button>Добавить</button>
                    </div>
                </div>
                <div className='card'>
                    <p className='skidka'>-45%</p>
                    <img src="https://www.kfc.kg/admin/files/medium/medium_6026.png" alt="" />
                    <h3>пучок редиски редики красн...</h3>
                    <p>250г</p>
                    <div>
                        <p>12 600 р</p>
                        <button>Добавить</button>
                    </div>
                </div>
            </div> */}


            {/*  */}
            {/* <div className='info-button' style={{ display: "flex" }}>

                <div className='start-1'>
                    <p>
                        Распродажа сегодня
                    </p>

                </div>
                <div className='start-2'>
                    <button><IoIosArrowBack /></button>
                    <button><IoIosArrowForward /></button>
                </div>
            </div>
            <div className='startt'>
                <div className='card'>
                    <p className='skidka'>-45%</p>
                    <img src="https://ru.ipepper.org/wp-content/uploads/2024/02/8-17.png" alt="" />
                    <h3>пучок редиски редики красн...</h3>
                    <p>250г</p>
                    <div>
                        <p>12 600 р</p>
                        <button>Добавить</button>
                    </div>
                </div>
                <div className='card'>
                    <p className='skidka'>-45%</p>
                    <img src="https://ru.ipepper.org/wp-content/uploads/2024/02/8-17.png" alt="" />
                    <h3>пучок редиски редики красн...</h3>
                    <p>250г</p>
                    <div>
                        <p>12 600 р</p>
                        <button>Добавить</button>
                    </div>
                </div>
                <div className='card'>
                    <p className='skidka'>-45%</p>
                    <img src="https://ru.ipepper.org/wp-content/uploads/2024/02/8-17.png" alt="" />
                    <h3>пучок редиски редики красн...</h3>
                    <p>250г</p>
                    <div>
                        <p>12 600 р</p>
                        <button>Добавить</button>
                    </div>
                </div>
                <div className='card'>
                    <p className='skidka'>-45%</p>
                    <img src="https://ru.ipepper.org/wp-content/uploads/2024/02/8-17.png" alt="" />
                    <h3>пучок редиски редики красн...</h3>
                    <p>250г</p>
                    <div>
                        <p>12 600 р</p>
                        <button>Добавить</button>
                    </div>
                </div>
            </div>


            {/*  */}
            {/* <div className='info-button' style={{ display: "flex" }}>

                <div className='start-1'>
                    <p>
                        Фрукты и овощи
                    </p>

                </div>

            </div>
            <div className='startt'>
                <div className='card mini'>
                    <p className='skidka'>-45%</p>
                    <img src="https://e1.edimdoma.ru/data/ingredients/0000/2374/2374-ed4_wide.jpg?1487746348" alt="" />
                    <h3>пучок редиски редики красн...</h3>
                    <p>250г</p>
                    <div>
                        <p>12 600 р</p>
                        <button>Добавить</button>
                    </div>
                </div>
                <div className='card'>
                    <p className='skidka'>-45%</p>
                    <img src="https://aif-s3.aif.ru/images/031/438/ac741bf2a992897e31909dd2aad3f96c.jpg" alt="" />
                    <h3>пучок редиски редики красн...</h3>
                    <p>250г</p>
                    <div>
                        <p>12 600 р</p>
                        <button>Добавить</button>
                    </div>
                </div>
                <div className='card'>
                    <p className='skidka'>-45%</p>
                    <img src="https://e1.edimdoma.ru/data/ingredients/0000/2374/2374-ed4_wide.jpg?1487746348" alt="" />
                    <h3>пучок редиски редики красн...</h3>
                    <p>250г</p>
                    <div>
                        <p>12 600 р</p>
                        <button>Добавить</button>
                    </div>
                </div>
                <div className='card'>
                    <p className='skidka'>-45%</p>
                    <img src="https://aif-s3.aif.ru/images/031/438/ac741bf2a992897e31909dd2aad3f96c.jpg" alt="" />
                    <h3>пучок редиски редики красн...</h3>
                    <p>250г</p>
                    <div>
                        <p>12 600 р</p>
                        <button>Добавить</button>
                    </div>
                </div>
                <div className='card'>
                    <p className='skidka'>-45%</p>
                    <img src="https://e1.edimdoma.ru/data/ingredients/0000/2374/2374-ed4_wide.jpg?1487746348" alt="" />
                    <h3>пучок редиски редики красн...</h3>
                    <p>250г</p>
                    <div>
                        <p>12 600 р</p>
                        <button>Добавить</button>
                    </div>
                </div>
                <div className='card'>
                    <p className='skidka'>-45%</p>
                    <img src="https://aif-s3.aif.ru/images/031/438/ac741bf2a992897e31909dd2aad3f96c.jpg" alt="" />
                    <h3>пучок редиски редики красн...</h3>
                    <p>250г</p>
                    <div>
                        <p>12 600 р</p>
                        <button>Добавить</button>
                    </div>
                </div>
            </div>

            <button className='ata'> + 199</button>
 */} 


            {/*  */}
            {/* <div className='info-button' style={{ display: "flex" }}>

                <div className='start-1'>
                    <p>
                        молочные продукты
                    </p>

                </div>

            </div>
            <div className='startt'>
                <div className='card'>
                    <p className='skidka'>-45%</p>
                    <img src="https://belayareka.kg/uploads/cache/d6a0e61bb14ec7332e4f8580a464738c.jpg" alt="" />
                    <h3>пучок редиски редики красн...</h3>
                    <p>250г</p>
                    <div>
                        <p>12 600 р</p>
                        <button>Добавить</button>
                    </div>
                </div>
                <div className='card'>
                    <p className='skidka'>-45%</p>
                    <img src="https://ru.ipepper.org/wp-content/uploads/2024/02/8-17.png" alt="" />
                    <h3>пучок редиски редики красн...</h3>
                    <p>250г</p>
                    <div>
                        <p>12 600 р</p>
                        <button>Добавить</button>
                    </div>
                </div>
                <div className='card'>
                    <p className='skidka'>-45%</p>
                    <img src="https://abi.kg/upload/iblock/4de/p3sh8xzqrdk45v14ovpcfz4z6e9k7sml.jpg" alt="" />
                    <h3>пучок редиски редики красн...</h3>
                    <p>250г</p>
                    <div>
                        <p>12 600 р</p>
                        <button>Добавить</button>
                    </div>
                </div>
                <div className='card'>
                    <p className='skidka'>-45%</p>
                    <img src="https://img01.flagma-kg.com/photo/moloko-3-2-1798591_medium.jpg" alt="" />
                    <h3>пучок редиски редики красн...</h3>
                    <p>250г</p>
                    <div>
                        <p>12 600 р</p>
                        <button>Добавить</button>
                    </div>
                </div>
                <div className='card'>
                    <p className='skidka'>-45%</p>
                    <img src="https://abi.kg/upload/iblock/507/k2nxc20zwuq53hdo9jnzbqp05te4wflg.jpg" alt="" />
                    <h3>пучок редиски редики красн...</h3>
                    <p>250г</p>
                    <div>
                        <p>12 600 р</p>
                        <button>Добавить</button>
                    </div>
                </div>
                <div className='card'>
                    <p className='skidka'>-45%</p>
                    <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdFuJc26ap-NZ_sIEbr8FsjJ0S-6VDT6ckSVWlB4_e3MhRCRs-MSeLLIkzLMdS8DTGDG0&usqp=CAU" alt="" />
                    <h3>пучок редиски редики красн...</h3>
                    <p>250г</p>
                    <div>
                        <p>12 600 р</p>
                        <button>Добавить</button>
                    </div>
                </div>
            </div> */}

            <button className='ata'> + 199</button>


            <Logo />

            {/*  */}
            {/* <div className='info-button' style={{ display: "flex" }}>

                <div className='start-1'>
                    <p>
                        Свежий хлеб
                    </p>

                </div>

            </div>
            <div className='startt'>
                <div className='card'>
                    <p className='skidka'>-45%</p>
                    <img src="https://yarhleb.org/upload/medialibrary/dee/deed45bac275777f436307bfbd506c60.jpg" alt="" />
                    <h3>пучок редиски редики красн...</h3>
                    <p>250г</p>
                    <div>
                        <p>12 600 р</p>
                        <button>Добавить</button>
                    </div>
                </div>
                <div className='card'>
                    <p className='skidka'>-45%</p>
                    <img src="https://yarhleb.org/upload/medialibrary/dee/deed45bac275777f436307bfbd506c60.jpg" alt="" />
                    <h3>пучок редиски редики красн...</h3>
                    <p>250г</p>
                    <div>
                        <p>12 600 р</p>
                        <button>Добавить</button>
                    </div>
                </div>
                <div className='card'>
                    <p className='skidka'>-45%</p>
                    <img src="https://yarhleb.org/upload/medialibrary/dee/deed45bac275777f436307bfbd506c60.jpg" alt="" />
                    <h3>пучок редиски редики красн...</h3>
                    <p>250г</p>
                    <div>
                        <p>12 600 р</p>
                        <button>Добавить</button>
                    </div>
                </div>
                <div className='card'>
                    <p className='skidka'>-45%</p>
                    <img src="https://yarhleb.org/upload/medialibrary/dee/deed45bac275777f436307bfbd506c60.jpg" alt="" />
                    <h3>пучок редиски редики красн...</h3>
                    <p>250г</p>
                    <div>
                        <p>12 600 р</p>
                        <button>Добавить</button>
                    </div>
                </div>
                <div className='card'>
                    <p className='skidka'>-45%</p>
                    <img src="https://yarhleb.org/upload/medialibrary/dee/deed45bac275777f436307bfbd506c60.jpg" alt="" />
                    <h3>пучок редиски редики красн...</h3>
                    <p>250г</p>
                    <div>
                        <p>12 600 р</p>
                        <button>Добавить</button>
                    </div>
                </div>
                <div className='card'>
                    <p className='skidka'>-45%</p>
                    <img src="https://yarhleb.org/upload/medialibrary/dee/deed45bac275777f436307bfbd506c60.jpg" alt="" />
                    <h3>пучок редиски редики красн...</h3>
                    <p>250г</p>
                    <div>
                        <p>12 600 р</p>
                        <button>Добавить</button>
                    </div>
                </div>
            </div> */}

            <button className='ata'> + 199</button>



            {/*  */}
            {/* <div className='info-button' >


                <div className='start-1'>
                    <p>
                        Шашлыки
                    </p>

                </div>

            </div>
            <div className='startt'>
                <div className='card'>
                    <p className='skidka'>-45%</p>
                    <img src="https://www.bahroma1.ru/goods/1200_800_assorty_lulya.jpg" alt="" />
                    <h3>пучок редиски редики красн...</h3>
                    <p>250г</p>
                    <div>
                        <p>12 600 р</p>
                        <button>Добавить</button>
                    </div>
                </div>
                <div className='card'>
                    <p className='skidka'>-45%</p>
                    <img src="https://www.bahroma1.ru/goods/1200_800_assorty_lulya.jpg" alt="" />
                    <h3>пучок редиски редики красн...</h3>
                    <p>250г</p>
                    <div>
                        <p>12 600 р</p>
                        <button>Добавить</button>
                    </div>
                </div>
                <div className='card'>
                    <p className='skidka'>-45%</p>
                    <img src="https://www.bahroma1.ru/goods/1200_800_assorty_lulya.jpg" alt="" />
                    <h3>пучок редиски редики красн...</h3>
                    <p>250г</p>
                    <div>
                        <p>12 600 р</p>
                        <button>Добавить</button>
                    </div>
                </div>
                <div className='card'>
                    <p className='skidka'>-45%</p>
                    <img src="https://www.bahroma1.ru/goods/1200_800_assorty_lulya.jpg" alt="" />
                    <h3>пучок редиски редики красн...</h3>
                    <p>250г</p>
                    <div>
                        <p>12 600 р</p>
                        <button>Добавить</button>
                    </div>
                </div>
                <div className='card'>
                    <p className='skidka'>-45%</p>
                    <img src="https://www.bahroma1.ru/goods/1200_800_assorty_lulya.jpg" alt="" />
                    <h3>пучок редиски редики красн...</h3>
                    <p>250г</p>
                    <div>
                        <p>12 600 р</p>
                        <button>Добавить</button>
                    </div>
                </div>
                <div className='card'>
                    <p className='skidka'>-45%</p>
                    <img src="https://www.bahroma1.ru/goods/1200_800_assorty_lulya.jpg" alt="" />
                    <h3>пучок редиски редики красн...</h3>
                    <p>250г</p>
                    <div>
                        <p>12 600 р</p>
                        <button>Добавить</button>
                    </div>
                </div>

            </div> */}





            <button className='ata'> + 199</button>



            {/*  */}
            <div className='card-text'>
                <h1>
                    Каждую неделю в 1000 семей мы приносим радость!
                </h1>
            </div>

            <div className='jasik'>


                <div className='women'>

                    <img src="https://st2.depositphotos.com/1096434/7449/v/450/depositphotos_74492739-stock-illustration-beautiful-girl-with-package-of.jpg" alt="" />
                    <div className='women_title'>


                        <a href="https://www.instagram.com/"><FaInstagram /></a>
                        <h4>stiflers___mom</h4>
                    </div>
                    <p>И на фото всего лишь половина того,<br />
                        что я заказала 🙆🏼 Какое же у них все<br />
                        вкусное 😍 Молочку съели почти<br />
                        сразу всю ☺️ Компот из ябл...</p>
                    <div className='wom'>
                        <p>Читать весь отзыв</p>

                    </div>
                </div>
                <div className='women'>

                    <img src="https://st2.depositphotos.com/1096434/7449/v/450/depositphotos_74492739-stock-illustration-beautiful-girl-with-package-of.jpg" alt="" />
                    <div className='women_title'>


                        <a href="https://www.instagram.com/"><FaInstagram /></a>
                        <h4>stiflers___mom</h4>
                    </div>
                    <p>И на фото всего лишь половина того,<br />
                        что я заказала 🙆🏼 Какое же у них все<br />
                        вкусное 😍 Молочку съели почти<br />
                        сразу всю ☺️ Компот из ябл...</p>
                    <div className='wom'>
                        <p>Читать весь отзыв</p>

                    </div>
                </div>
                <div className='women'>

                    <img src="https://st2.depositphotos.com/1096434/7449/v/450/depositphotos_74492739-stock-illustration-beautiful-girl-with-package-of.jpg" alt="" />
                    <div className='women_title'>


                        <a href="https://www.instagram.com/"><FaInstagram /></a>
                        <h4>stiflers___mom</h4>
                    </div>
                    <p>И на фото всего лишь половина того,<br />
                        что я заказала 🙆🏼 Какое же у них все<br />
                        вкусное 😍 Молочку съели почти<br />
                        сразу всю ☺️ Компот из ябл...</p>
                    <div className='wom'>
                        <p>Читать весь отзыв</p>

                    </div>
                </div>
                <div className='women'>
                    <img src="https://st2.depositphotos.com/1096434/7449/v/450/depositphotos_74492739-stock-illustration-beautiful-girl-with-package-of.jpg" alt="" />
                    <div className='women_title'>


                        <a href="https://www.instagram.com/"><FaInstagram /></a>
                        <h4>stiflers___mom</h4>
                    </div>


                    <p>И на фото всего лишь половина того,<br />
                        что я заказала 🙆🏼 Какое же у них все<br />
                        вкусное 😍 Молочку съели почти<br />
                        сразу всю ☺️ Компот из ябл...</p>
                    <div className='wom'>
                        <p>Читать весь отзыв</p>

                    </div>
                </div>
            </div >



            <button className='www'> читать все отзывы</button>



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



            {/* <Footer/> */}
        </div>

    )
}

export default Section
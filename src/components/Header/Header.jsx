// import React from 'react'
// import './Header.scss'
// import { AiOutlineCalendar } from "react-icons/ai";
// import { IoPersonOutline } from "react-icons/io5";
// import { PiAppleLogoBold } from "react-icons/pi";
// import { Link } from 'react-router-dom';
// import Depozit from '../depozit/depozit';
// import Dostavka from '../dostavka/dostavka';
// import Otzyvy from '../otzyvy/otzyvy';


// function Header() {
//   console.log("AiOutlineCalendar", AiOutlineCalendar)


//   return (
//     <header className='header'>


//       <div>
//         <div className='head'>
//           <PiAppleLogoBold style={{ color: "rgb(243, 120, 6)" }} />
//           <div className='moscow'>
//             <li style={{color:"rgb(243, 120, 6)"}}>
//               MOSCOW <br />
//               F R E S H
//             </li>
//           </div>


//           <div className='delivering'>
//             <p className='deliver'>Ближайшая доставка:</p>
//             <p className='deliver'>Сегодня 20:00-22:00</p>
//           </div>
//           <div className='searcher'>
//             {/* <img src="" alt="" /> */}
//             <input type="text" placeholder='Что ищем сегодня?' />
//           </div>
//           <div className='nav'>
//             <ul>
//               <Link  className=" text-111"to="/service">О сервисе</Link>
//               <Link className=" text-111"to="/avacado"><li>Avacado</li></Link>
//               <Link className="text-111" to="dostavka"><li>Доставка</li></Link>
//               <Link className="text-111"to="depozit"><li>Депозит</li></Link>
//               {/* <Link  to ="/armenia">армения</Link> */}
            

//             </ul>
//           </div>
//           <div className='profiles'>
      
//           </div>
//           <div className='logotype'>

//             <AiOutlineCalendar style={{ color: "white" }} />
//             <IoPersonOutline style={{ color: "white" }} />
//             <p class="numbers">17</p>

//           </div>
//         </div>
//         <div className='head-mid'>
//           <div className='start'>
//             <Link className='text-111' to=""><li>рекомендуем</li></Link>
//             <a className='text-111' href=""> <li>распродажа</li></a>
//             <Link className=" text-111"to="/SonAp"> <li>фрукты и овощи</li></Link>
//             <Link className='text-111'><li>молочные продукты</li></Link>
//           <Link className='text-111'><li>свежий хлеб</li></Link>
//            <a className='text-111'> <li>шашлыки</li></a>
//            <a className=" text-111"href=""><li>мясо</li></a>
//             <a className='text-111' href=""><li>рыба</li></a>
//             <a className=" text-111"href=""><li>орехи и сухофрукты</li></a>
//             <a  className=" text-111"href=""><li>напитки</li></a>
//             <a className='text-111' href=""><li>домашняя кулинария</li></a>
//             <a className='text-111' href=""><li>десерты</li></a>
//             <a className='text-111' href=""><li>детям</li></a>
//           </div>
//         </div>
//       </div>
//     </header>
//   )
// }

// export default Header



// Header.jsx
import React, { useState } from 'react';
import './Header.scss';
import { AiOutlineCalendar } from "react-icons/ai";
import { IoPersonOutline } from "react-icons/io5";
import { PiAppleLogoBold } from "react-icons/pi";
import { Link } from 'react-router-dom';

function Header() {
  const [searchTerm, setSearchTerm] = useState('');

  const topLinks = [
    { name: "О сервисе", path: "/service" },
    { name: "Avacado", path: "/avacado" },
    { name: "Доставка", path: "/dostavka" },
    { name: "Депозит", path: "/depozit" }
  ];

  const categories = [
    "рекомендуем",
    "распродажа",
    "фрукты и овощи",
    "молочные продукты",
    "свежий хлеб",
    "шашлыки",
    "мясо",
    "рыба",
    "орехи и сухофрукты",
    "напитки",
    "домашняя кулинария",
    "десерты",
    "детям"
  ];

  const filteredTopLinks = topLinks.filter(link =>
    link.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredCategories = categories.filter(cat =>
    cat.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <header className='header'>
      <div className='head'>
        <PiAppleLogoBold style={{ color: "rgb(243, 120, 6)" }} />
        <div className='moscow'>
          <li style={{color:"rgb(243, 120, 6)"}}>MOSCOW <br /> F R E S H</li>
        </div>

        <div className='delivering'>
          <p className='deliver'>Ближайшая доставка:</p>
          <p className='deliver'>Сегодня 20:00-22:00</p>
        </div>

        <div className='searcher'>
          <input
            type="text"
            placeholder='Что ищем сегодня?'
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className='nav'>
          <ul>
            {filteredTopLinks.map((link, i) => (
              <Link key={i} className="text-111" to={link.path}><li>{link.name}</li></Link>
            ))}
          </ul>
        </div>

        <div className='profiles'>
          {/* иконки можно оставить */}
        </div>

        <div className='logotype'>
          <AiOutlineCalendar style={{ color: "white" }} />
          <IoPersonOutline style={{ color: "white" }} />
          <p className="numbers">17</p>
        </div>
      </div>

      <div className='head-mid'>
        <div className='start'>
          {filteredCategories.map((cat, i) => (
            <Link key={i} className='text-111' to=""><li>{cat}</li></Link>
          ))}
        </div>
      </div>
    </header>
  );
}

export default Header;

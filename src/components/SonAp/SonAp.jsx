import React, { useState } from "react";
import "./SonAp.scss";

const data = [
  {
    id: 1,
    name: "Виноград свежий",
    weight: "250г",
    oldPrice: 150,
    newPrice: 89,
    discount: "-42%",
    img: "https://foodcity.ru/storage/products/October2018/dSTg1Wk44PJACMVYH1Z5.jpg",
  },
  {
    id: 2,
    name: "Мандарины",
    weight: "500г",
    oldPrice: 220,
    newPrice: 129,
    discount: "-42%",
    img: "https://images.gastronom.ru/g-QaALP5iu0nK9U3WmaGqejMh9NPekzWsTLRdyf_IjM/pr:product-cover-image/g:ce/rs:auto:0:0:0/L2Ntcy9hbGwtaW1hZ2VzL2UwYTAwZGZlLThjMDEtNDg2OS1iNWU5LTMyOTA4YzVjZjM3Yi5qcGc.webp",
  },
  {
    id: 3,
    name: "Гранат",
    weight: "1 шт",
    oldPrice: 180,
    newPrice: 105,
    discount: "-42%",
    img: "https://www.hausdorf.ru/upload/medialibrary/4e9/hmwx5oel74emu0jye8pq2d0ixk02jj3e/Mozhno-li_-kak-i-skolko-khranit-granat-v-kholodilnike.jpg",
  },
  {
    id: 4,
    name: "Апельсин",
    weight: "1 кг",
    oldPrice: 200,
    newPrice: 119,
    discount: "-42%",
    img: "https://i0.wp.com/ethnopolis.ru/wp-content/uploads/2023/07/apelsin.jpg?resize=640%2C515&ssl=1",
  },
  {
    id: 5,
    name: "Черника",
    weight: "125г",
    oldPrice: 240,
    newPrice: 139,
    discount: "-42%",
    img: "https://m.dom-eda.com/uploads/images/catalog/item/61dc32dd90/22fbb3e3d6_1000.jpg",
  },
  {
    id: 6,
    name: "Помидоры",
    weight: "1 кг",
    oldPrice: 160,
    newPrice: 95,
    discount: "-42%",
    img: "https://cdn.tveda.ru/thumbs/db1/db1672abf59a61528878954069d78d8b/d80c8f436673eaf69a945d2955c44b38.jpg",
  },
  {
    id: 7,
    name: "Арбуз",
    weight: "1 шт",
    oldPrice: 300,
    newPrice: 175,
    discount: "-42%",
    img: "https://sdelaemvkusno.ru/wp-content/uploads/2022/10/kak-narezat-arbuz-1.jpg",
  },
  {
    id: 8,
    name: "Бананы",
    weight: "1 кг",
    oldPrice: 140,
    newPrice: 80,
    discount: "-42%",
    img: "https://images.gastronom.ru/gHyt_BLeypSAgg2SrnNf6cmC4lE31U43C-wQ_4Qpsb0/pr:product-cover-image/g:ce/rs:auto:0:0:0/L2Ntcy9hbGwtaW1hZ2VzL2YwN2VlN2EyLTE2MTUtNDAwYS04MjExLTNiZTA5OTc5OGMwZS5qcGc.webp",
  },
  {
    id: 9,
    name: "Апельсин",
    weight: "1 шт",
    oldPrice: 90,
    newPrice: 55,
    discount: "-42%",
    img: "https://i0.wp.com/ethnopolis.ru/wp-content/uploads/2023/07/apelsin.jpg?resize=640%2C515&ssl=1",
  },
  {
    id: 10,
    name: "Малина",
    weight: "125г",
    oldPrice: 260,
    newPrice: 150,
    discount: "-42%",
    img: "https://m.dom-eda.com/uploads/images/catalog/item/0bc9aaa983/e9d04a14f0_1000.png",
  },
  {
    id: 11,
    name: "Финики",
    weight: "200г",
    oldPrice: 210,
    newPrice: 120,
    discount: "-42%",
    img: "https://meal-shop.ru/netcat_files/mealshop/item/big/6299f0918bf8e_Kulik_0043_1_.jpg",
  },
];


const meat = [
  {
    id: 1,
    name: "мясо",
    weight: "250г",
    oldPrice: 150,
    newPrice: 89,
    discount: "-42%",
    img: "https://onclinic.ua/storage/media/articles/646/bDMhwsqqLlejimIuULzaoytQPeXhVxEz7Uw9f7DR_826.jpg",
  },
  {
    id: 2,
    name: "Мясо",
    weight: "500г",
    oldPrice: 220,
    newPrice: 129,
    discount: "-42%",
    img: "https://onclinic.ua/storage/media/articles/646/bDMhwsqqLlejimIuULzaoytQPeXhVxEz7Uw9f7DR_826.jpg",
  },
  {
    id: 3,
    name: "мясо",
    weight: "1 шт",
    oldPrice: 180,
    newPrice: 105,
    discount: "-42%",
    img: "https://onclinic.ua/storage/media/articles/646/bDMhwsqqLlejimIuULzaoytQPeXhVxEz7Uw9f7DR_826.jpg",
  },
  {
    id: 4,
    name: "мясо",
    weight: "1 кг",
    oldPrice: 200,
    newPrice: 119,
    discount: "-42%",
    img: "https://onclinic.ua/storage/media/articles/646/bDMhwsqqLlejimIuULzaoytQPeXhVxEz7Uw9f7DR_826.jpg",
  },
  {
    id: 5,
    name: "мясо",
    weight: "125г",
    oldPrice: 240,
    newPrice: 139,
    discount: "-42%",
    img: "https://onclinic.ua/storage/media/articles/646/bDMhwsqqLlejimIuULzaoytQPeXhVxEz7Uw9f7DR_826.jpg",
  },
  {
    id: 6,
    name: "мясо",
    weight: "1 кг",
    oldPrice: 160,
    newPrice: 95,
    discount: "-42%",
    img: "https://onclinic.ua/storage/media/articles/646/bDMhwsqqLlejimIuULzaoytQPeXhVxEz7Uw9f7DR_826.jpg",
  },
];


const fish = [
  {
    id: 1,
    name: "рыба",
    weight: "1 шт",
    oldPrice: 300,
    newPrice: 175,
    discount: "-42%",
    img: "https://fish-express.ru/upload/iblock/23f/xwhl87ybxq92xnbhpi5ogb9m2j63ecyo/14620_1.jpg",
  },
  {
    id: 2,
    name: "рыба",
    weight: "1 кг",
    oldPrice: 140,
    newPrice: 80,
    discount: "-42%",
    img: "https://fish-express.ru/upload/iblock/23f/xwhl87ybxq92xnbhpi5ogb9m2j63ecyo/14620_1.jpg",
  },
  {
    id: 3,
    name: "рыба",
    weight: "1 шт",
    oldPrice: 90,
    newPrice: 55,
    discount: "-42%",
    img: "https://fish-express.ru/upload/iblock/23f/xwhl87ybxq92xnbhpi5ogb9m2j63ecyo/14620_1.jpg",
  },
  {
    id: 4,
    name: "рыба",
    weight: "125г",
    oldPrice: 260,
    newPrice: 150,
    discount: "-42%",
    img: "https://fish-express.ru/upload/iblock/23f/xwhl87ybxq92xnbhpi5ogb9m2j63ecyo/14620_1.jpg",
  },
  {
    id: 5,
    name: "рыба",
    weight: "200г",
    oldPrice: 210,
    newPrice: 120,
    discount: "-42%",
    img: "https://fish-express.ru/upload/iblock/23f/xwhl87ybxq92xnbhpi5ogb9m2j63ecyo/14620_1.jpg",
  },


  {
    id: 6,
    name: "рыба",
    weight: "250г",
    oldPrice: 150,
    newPrice: 89,
    discount: "-42%",
    img: "https://fish-express.ru/upload/iblock/23f/xwhl87ybxq92xnbhpi5ogb9m2j63ecyo/14620_1.jpg",
  },
];



export function SonAp() {
  const [cartCount, setCartCount] = useState(0);

  const handleAdd = (id) => {
    setCartCount(cartCount + 1);
    const btn = document.getElementById(`btn-${id}`);
    if (btn) {
      btn.textContent = "Добавлено ✅";
      setTimeout(() => {
        btn.textContent = "Добавить";
      }, 1500);
    }
  };

  return (
    <div>
      <div className="cart">
        🛒 В корзине: <span>{cartCount}</span> товаров
      </div>

      <div className="cards">
        {data.map((p) => (
          <div className="card" key={p.id}>
            <div className="discount">{p.discount}</div>
            <img src={p.img} alt={p.name} />
            <h3>{p.name}</h3>
            <p className="weight">{p.weight}</p>
            <div className="price-block">
              <span className="old-price">{p.oldPrice}</span>
              <span className="new-price">{p.newPrice}</span>
            </div>
            <button
              className="add-btn"
              id={`btn-${p.id}`}
              onClick={() => handleAdd(p.id)}
            >
              Добавить
            </button>
          </div>
        ))}
      </div>

      <div className="cards">
        {meat.map((p) => (
          <div className="card" key={p.id}>
            <div className="discount">{p.discount}</div>
            <img src={p.img} alt={p.name} />
            <h3>{p.name}</h3>
            <p className="weight">{p.weight}</p>
            <div className="price-block">
              <span className="old-price">{p.oldPrice}</span>
              <span className="new-price">{p.newPrice}</span>
            </div>
            <button
              className="add-btn"
              id={`btn-${p.id}`}
              onClick={() => handleAdd(p.id)}
            >
              Добавить
            </button>
          </div>
        ))}
      </div>


      <div className="cards">
        {fish.map((p) => (
          <div className="card" key={p.id}>
            <div className="discount">{p.discount}</div>
            <img src={p.img} alt={p.name} />
            <h3>{p.name}</h3>
            <p className="weight">{p.weight}</p>
            <div className="price-block">
              <span className="old-price">{p.oldPrice}</span>
              <span className="new-price">{p.newPrice}</span>
            </div>
            <button
              className="add-btn"
              id={`btn-${p.id}`}
              onClick={() => handleAdd(p.id)}
            >
              Добавить
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}


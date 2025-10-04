import React, { useState } from "react";
import "./Avacado.scss";

function Avacado() {
    return (

        <div class="product-page">
            <div class="product-main">
                <div class="product-image">
                    <img src="https://www.tvtomsk.ru/uploads/images/2023/08/03/93c1601551d4d7.jpg" alt="Авокадо" />
                    <span class="discount">-45%</span>
                </div>

                <div class="product-info">
                    <h1>Авокадо</h1>
                    <p class="weight">500 г</p>
                    <p class="description">
                        Авокадо — удивительный плод, отличающийся повышенным содержанием жиров и поэтому являющийся самым калорийным из фруктов...
                    </p>

                    <div class="nutrition">
                        <div class="nutrient">
                            <p class="value">129.50</p>
                            <p class="label">ккал</p>
                        </div>
                        <div class="nutrient">
                            <p class="value">2</p>
                            <p class="label">Белки (г)</p>
                        </div>
                        <div class="nutrient">
                            <p class="value">14,66</p>
                            <p class="label">Жиры (г)</p>
                        </div>
                        <div class="nutrient">
                            <p class="value">1,83</p>
                            <p class="label">Углеводы (г)</p>
                        </div>
                    </div>

                    <div class="price-block">
                        <p class="new-price">10 995 ₽</p>
                        <p class="old-price">19 995 ₽</p>
                        <button class="add">Добавить</button>
                    </div>
                </div>
            </div>

            <h2>С этим часто покупают</h2>
            <div class="also-buy">
                <div className="poth"></div>
                <div className="poth"></div>
                <div class="also-buy-cards">
                    <div class="card-small">
                        <img src="https://im.therecepts.com/recipes/2880/z/z1Kh2sgSIvc_2880.jpg" alt="Продукт" />
                        <span class="discount-small">-45%</span>
                        <p class="name">Пучок редиски редик...</p>
                        <p class="weight-small">250 г</p>
                        <p class="price-small">12 600 ₽</p>
                        <button class="add-small">Добавить</button>
                    </div>

                </div>

                <div class="also-buy-cards">
                    <div class="card-small">
                        <img src="https://im.therecepts.com/recipes/2880/z/z1Kh2sgSIvc_2880.jpg" alt="Продукт" />
                        <span class="discount-small">-45%</span>
                        <p class="name">Пучок редиски редик...</p>
                        <p class="weight-small">250 г</p>
                        <p class="price-small">12 600 ₽</p>
                        <button class="add-small">Добавить</button>
                    </div>

                </div>
                <div class="also-buy-cards">
                    <div class="card-small">
                        <img src="https://im.therecepts.com/recipes/2880/z/z1Kh2sgSIvc_2880.jpg" alt="Продукт" />
                        <span class="discount-small">-45%</span>
                        <p class="name">Пучок редиски редик...</p>
                        <p class="weight-small">250 г</p>
                        <p class="price-small">12 600 ₽</p>
                        <button class="add-small">Добавить</button>
                    </div>

                </div>
                <div class="also-buy-cards">
                    <div class="card-small">
                        <img src="https://im.therecepts.com/recipes/2880/z/z1Kh2sgSIvc_2880.jpg" alt="Продукт" />
                        <span class="discount-small">-45%</span>
                        <p class="name">Пучок редиски редик...</p>
                        <p class="weight-small">250 г</p>
                        <p class="price-small">12 600 ₽</p>
                        <button class="add-small">Добавить</button>
                    </div>

                </div>
                <div class="also-buy-cards">
                    <div class="card-small">
                        <img src="https://im.therecepts.com/recipes/2880/z/z1Kh2sgSIvc_2880.jpg" alt="Продукт" />
                        <span class="discount-small">-45%</span>
                        <p class="name">Пучок редиски редик...</p>
                        <p class="weight-small">250 г</p>
                        <p class="price-small">12 600 ₽</p>
                        <button class="add-small">Добавить</button>
                    </div>

                </div>
                <div class="also-buy-cards">
                    <div class="card-small">
                        <img src="https://im.therecepts.com/recipes/2880/z/z1Kh2sgSIvc_2880.jpg" alt="Продукт" />
                        <span class="discount-small">-45%</span>
                        <p class="name">Пучок редиски редик...</p>
                        <p class="weight-small">250 г</p>
                        <p class="price-small">12 600 ₽</p>
                        <button class="add-small">Добавить</button>
                    </div>

                </div>
                <div class="also-buy-cards">
                    <div class="card-small">
                        <img src="https://im.therecepts.com/recipes/2880/z/z1Kh2sgSIvc_2880.jpg" alt="Продукт" />
                        <span class="discount-small">-45%</span>
                        <p class="name">Пучок редиски редик...</p>
                        <p class="weight-small">250 г</p>
                        <p class="price-small">12 600 ₽</p>
                        <button class="add-small">Добавить</button>
                    </div>

                </div>
            </div>

            <div className="kod">
               <a style={{color:"orange"}} href=""><h4>Характеристики</h4></a>
                <h4 style={{color:"grey"}}>Описание и полезные свойства</h4>
            </div>
            <h3 style={{color:"grey"}}>Состав:</h3>
            <h4>Вода, сахар, кокос, молоко сухое, сок манго, агар-агар, масло растительное, ароматизаторидентичный натуральному "манго", регулятор кислотности (лимонная кислота), <br />
             эмульгатор (моно- и диглицериды жирных кислот), красители (Е102, Е129)идентичный натуральному "манго", регулятор кислотности (лимонная кислота), эмульгатор <br />
              (моно- и диглицериды жирных кислот), красители (Е102, Е129)</h4>




            <h3 style={{color:"grey"}}>Страна производитель:</h3>
            <h4>Малайзия</h4>




            <h3 style={{color:"grey"}}>Срок годности:</h3>
            <h4>18  мес</h4>


            <h3 style={{color:"grey"}}>Условия хранения:</h3>
            <h4>Хранить в сухом прохладном месте, от 0°C до +25°C</h4>
        </div>




    )
}

export default Avacado
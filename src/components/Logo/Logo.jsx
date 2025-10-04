import React from 'react'
import QR from "../../assets/qr.jpeg"
import "./Logo.scss"

export default function Logo() {
    return (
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

    )
}

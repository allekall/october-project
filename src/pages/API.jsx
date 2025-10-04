import React, { useState, useEffect} from 'react'
const API_A = "https://68ae8d75b91dfcdd62b97a18.mockapi.io/Card"

function API() {
    const [List, setList] = useState([])
    const [count, setCount] = useState( 0 )

    async function getUser() {
        try {
            const res = await fetch(API_A)
            const data = await res.json()

            console.log(data);
            setList(data)
        } catch (error) {
            console.log(error);
        }
    }
 useEffect(() => {
    getUser()
 }, []) 
 
 console.log (List)

    return (
        <div>
            About
        <h1>{count}</h1>
        <button onClick = {() => setCount(count + 10)}>Click me</button>
        {
            List.map((item) =>(
                <div key={item.id}>
                    <img src={item.avatar} alt = ""/>
                    <h2>{item.name}</h2>
                </div>
            ))
        }
        </div>
    )
}

export default API

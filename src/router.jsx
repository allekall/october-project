import { createBrowserRouter } from 'react-router-dom'
import Layout from './components/Layout/Layout'
import Home from './pages/Home'
import Depozit from './components/depozit/depozit'
import Service from './components/Service/Service'
import Otzyvy from './components/dostavka/Dostavka'
import API from './pages/API'
import { SonAp } from './components/SonAp/SonAp'
import Dostavka from './components/dostavka/Dostavka'
import Avacado from './components/Avacado/Avacado'
import Card from './pages/Card'
const myRouter = createBrowserRouter([
    {
        path: "/",
        element: <Layout />,
        children: [
            {
                path: "/",
                element: <Home />
            },

            {
                path: "service",
                element: <Service />
            },
            {
                path: "depozit",
                element: <Depozit />
            }, {
                path: "api",
                element: <API />
            }, {
                path: "SonAp",
                element: <SonAp />
            },
            {
                path: "dostavka",
                element: <Dostavka />
            },
            {
                path: "avacado",
                element: <Avacado />
            },
            {
                path: "card",
                element: <Card/>
            }



        ]
    }
])

export default myRouter
import {createBrowserRouter, RouterProvider} from "react-router";
import LandingPage from "../pages/LandingPage";
import FoodAndDrink from "../pages/Food";
import Contact from "../pages/Contact";
import { Room } from "../pages/Room";


const router = createBrowserRouter([
    {path:"/", element:<LandingPage />},
    {path:"/the-rooms", element:<Room />},
    {path:"/food", element:<FoodAndDrink />},
    {path:"/contact", element:<Contact />}
])

export default function RouterConfig(){
    return(
        <>
        <RouterProvider router={router} />
        </>
    )
}
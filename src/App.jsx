import { createBrowserRouter } from "react-router-dom"
import Navbar from "./components/Navbar"
import Body from "./components/Body";

export default function App() {

  const router = createBrowserRouter([
    {
      path:"/",
      element:<Navbar/>,
      children:[
        {
          path:"/projects",
          element:<Body/>
        }
     

      ]
    }
    
  ])

  return (
 
   

 <div>

 </div>
  );
}

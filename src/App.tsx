import { Route, Routes } from 'react-router-dom'
import './App.css'
import HomePage from './pages/HomePage'
import CartPages from './pages/CartPages'
import { useState } from 'react'
import { apiArray } from './components/Types/Types'

function App() {



const [cart, setCart] = useState<apiArray[]>([]);
function addToCart(cardsData: apiArray){
  if(!cart.find((product)=> product.id === cardsData.id)){

    setCart((prev) => [...prev, cardsData])
  }

}
function deletefromCart(cardsData: apiArray){

     setCart(prev => prev.filter(product => product.id !== cardsData.id));

}

 
  return (
    <>
    <Routes>
    <Route path='/' cartCount={cart.length} element={<HomePage cart={cart} addToCart={addToCart} />} />
    <Route path='/cart' element={<CartPages deletefromCart={deletefromCart} cart={cart} />}/>
    </Routes>
      
    </>
  )
}

export default App

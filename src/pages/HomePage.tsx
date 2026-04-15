import Navbar from '../components/Navbar/Navbar'
import Cards from '../components/Cards/Cards'

import { dataType } from '../components/Types/Types'
interface HomePageProps {
  cart: dataType[]
  addToCart: (item: dataType) => void,
  cartCount: number;

}

const HomePage = ({cart, addToCart, }: HomePageProps) => {

  return (
    <div>
      <Navbar cartCount={cart.length} cart={cart}/>
      <Cards cart={cart} addToCart={addToCart}/>
    </div>
  )
}

export default HomePage
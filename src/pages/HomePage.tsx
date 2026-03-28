import Navbar from '../components/Navbar/Navbar'
import Cards from '../components/Cards/Cards'
type dataType = {
 userId: number,
 id: number,
 title: string
}
type CardsProps = {
  cart: dataType[]
  addToCart: (item: dataType) => void
}
const HomePage = ({cart, addToCart, }: CardsProps) => {

  return (
    <div>
      <Navbar cartCount={cart.length} cart={cart}/>
      <Cards cart={cart} addToCart={addToCart}/>
    </div>
  )
}

export default HomePage
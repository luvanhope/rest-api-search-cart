import Navbar from '../components/Navbar/Navbar'
import Korzina from '../components/Cart/Korzina'
type dataType = {
 userId: number,
 id: number,
 title: string
}
type CartProps = {
  cart: dataType[]
  deletefromCart: (item: dataType) => void
}
const CartPages = ({cart, deletefromCart}: CartProps) => {
  return (
    <div>
      <Navbar cartCount={cart.length}/>
      <Korzina deletefromCart={deletefromCart} cart={cart} />
    </div>
  )
}

export default CartPages

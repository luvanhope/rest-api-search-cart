import "./Korzina.css"
import { dataType } from "../Types/Types";
import { CartProps } from "../Types/Types";


const Korzina = ({cart, deletefromCart}: CartProps) => {
  return (
    <>
    <div className="cart">
      <div className="container">
        <div className="cart__wrapper">
      {cart && cart.map((prodcut: dataType)=>{
        return (
          <div key={prodcut.id} className="cart__product">
             
            <h1 className='TEST' >{prodcut.userId}</h1>
            <p className="cart__title">{prodcut.id}.{prodcut.title}</p>
            <button className="deleteFromCart" onClick={()=> deletefromCart(prodcut)} >delete</button>
          </div>
        )
      })}

        </div>
      </div>
    </div>
    </>
  )
}

export default Korzina

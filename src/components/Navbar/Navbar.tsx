import { NavLink } from 'react-router-dom'
import "./Navbar.css" 
import { dataType } from '../Types/Types'

interface NavbarProps {
  cartCount: number
  cart?: dataType[] // если будешь использовать список товаров
}

const Navbar = ({cartCount}: NavbarProps) => {
  return (
    <>
      <div className="navbar">
        <div className="container">
            <div className="navbar__wrapper">
              <NavLink to={"/"}>

                <img src="/vite.svg" alt="" className="navbar__img" />
              </NavLink>
                <ul className='navbar__ul'>
                    <li><NavLink to={""}>About</NavLink> </li>
                    <li><NavLink  to={""}>Favorites❤</NavLink></li>
                    <li><NavLink  to={"/cart"}>Cart🛒 {cartCount}</NavLink></li>
                </ul>
            </div>
        </div>
      </div>
    </>
  )
}

export default Navbar

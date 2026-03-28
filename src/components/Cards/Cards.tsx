 import  { useEffect, useState } from 'react'
import "./Cards.css"
import { dataType } from '../Types/Types'
import { CardsProps } from '../Types/Types'



const Cards = ({ addToCart}: CardsProps) => {
    const url = "https://jsonplaceholder.typicode.com/albums"
   const [datas, setDatas] = useState<dataType[]>([]);
   const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
const [visible, setVisible] = useState(10)
const [search, setSearch] = useState("")
   useEffect(()=> {
    async function getData() {
        try {
           const res = await fetch(url);
           if(!res.ok) throw new Error(`ошибка ${res.status}`)
            const data: dataType[] = await res.json();
        
        setDatas(data)
        setLoading(false)
        } catch (error) {
        setLoading(false)
  if (error instanceof Error) {
    setError(error.message)
  } else {
    setError(String(error))
  }
        } 
    }
    getData();
   }, [])

  const searched: dataType[] = datas.filter((card)=> card?.title.toLowerCase().includes(search.toLowerCase()) || card.userId.toString().toLowerCase().includes(search.toLowerCase())) 
  const HaveToShow = search ? searched : datas;
  return (
    <>
      <div  className="cards">
        <div className="container">
            <div className="cards__wrapper">
            <input value={search} onChange={(e)=> setSearch(e.target.value) } type="text" className="search__inp" placeholder='search Album or Title' />


                <div className="cards__data">
             {datas && HaveToShow.slice(0, visible).map((album) =>{
                return (
                    <div key={album.id} className="album">
                       <h1 className="album__title">{album.userId}</h1>
                       <p className="album__text">{album.id}.{album.title}
                       </p>
                       <button className='addToCart' onClick={()=> addToCart(album)} >add 🛒</button>
                    </div>
                )
             })}
                </div>

             {loading && ( 
                <div className='loading'>
                    <h1 className='loading__title'>Loading...</h1>
                </div>              
                )}

             {error && (
                <div className='error'>
                    <h1 className='error__title'>{ error}</h1>
                </div>
                 )}

             <div className="cards__btns">
             <button className="cardsMore__btn" onClick={()=> setVisible((prev)=> prev +10 )}>Show More</button>

             <button className="cardsClose__btn" onClick={()=> setVisible(10)}>Close</button>
             </div>
            </div>
        </div>
      </div>
    </>
  )
}

export default Cards

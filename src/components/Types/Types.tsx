
export type dataType = {
  id: number
  userId: number
  title: string
}
export type CartProps = {
  cart: dataType[]
  deletefromCart: (item: dataType) => void
}
export type CardsProps = {
  cart: dataType[]
  addToCart: (item: dataType) => void
}

export type apiArray ={
  id: number,
  userId: number,
  title: string;
}
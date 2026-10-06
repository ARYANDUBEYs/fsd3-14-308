import Book from "./components/Book"
import Pen from "./componenets/Pen"
import {books} from "./data/books"
import {pens} from "./data/pens"

const b1 = {
  picUrl:"https://m.media-amazon.com/images/I/41QOkKdG-GL._SX342_SY445_FMwebp_.jpg",
  bname: "React Book",
  price: 1199,
  quantity: 10,
  rating: 5.0,
};

function Book(){
  return(
    <div>
      <img
        src={b1.picUrl}
        alt={b1.bname}
      />
      <h1>{b1.bname}</h1>
      <h2>Price: {b1.price}</h2>
      <h3>Quantity: {b1.quantity}</h3>
      <h4>Rating: {b1.rating}</h4>
    </div>
  );
}
const products = {
  {title: "Cabbage", id: 1, isFruit: false}
  {title: "Potato", id: 1, isFruit: false}
  {title: "Banana", id: 1, isFruit: true}
  {title: "Apple", id: 1, isFruit: true}
}

const ListItem = products.map((item) => <li>{item.title}</li>)

console.log(ListItem);


export default function App(){
  return(
    <>
      <Book/>
      <h1>Hello React</h1>
      <Book/>
      <Book/>
      <Book/>
    </>
  );
}
import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
const pizzaData = [
  {
    name: "Focaccia",
    ingredients: "Bread with italian olive oil and rosemary",
    price: 6,
    photoName: "pizzas/focaccia.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Margherita",
    ingredients: "Tomato and mozarella",
    price: 10,
    photoName: "pizzas/margherita.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Spinaci",
    ingredients: "Tomato, mozarella, spinach, and ricotta cheese",
    price: 12,
    photoName: "pizzas/spinaci.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Funghi",
    ingredients: "Tomato, mozarella, mushrooms, and onion",
    price: 12,
    photoName: "pizzas/funghi.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Salamino",
    ingredients: "Tomato, mozarella, and pepperoni",
    price: 15,
    photoName: "pizzas/salamino.jpg",
    soldOut: true,
  },
  {
    name: "Pizza Prosciutto",
    ingredients: "Tomato, mozarella, ham, aragula, and burrata cheese",
    price: 18,
    photoName: "pizzas/prosciutto.jpg",
    soldOut: false,
  },
];


function App(){
  return <div className='container'>
    <Header/>
    <Menu/>
    <Footer/>
  </div>
}
function Header(){

  const style= {}
  return (
    <header className='header'>
      <h1 style={style} >
        Fast React Pizza Co.
      </h1>
    </header>
  )
}

function Menu(){
  return(
    <main className='menu'>
          <h2>Our menu</h2>
          <p>Authentic Italian cuisine . 6 creative dishes choose from. All from our stone oven, all organic, all delicious.  </p>
          <ul className='pizzas'>
            {pizzaData.length > 0 ? (
              pizzaData.map((pizza) => (
                <Pizza
                  key={pizza.name}
                  name={pizza.name}
                  ingredients={pizza.ingredients}
                  photoName={pizza.photoName}
                  price={pizza.price}
                  soldOut={pizza.soldOut}
                />
              ))
            ) : (
              <p>We're still working on our menu. Please come back later.</p>
            )}
          </ul>
        {/* <Pizza 
          name = 'Pizza Spinaci' 
          ingredients = 'Tomato, mozarella, spinach, and ricotta cheese' 
          photoName = 'pizzas/spinaci.jpg'
          price = {10} />
        <Pizza
          name= "Pizza Funghi"
          ingredients= "Tomato, mozarella, mushrooms, and onion"
          price={12}
          photoName = "pizzas/funghi.jpg"
          
        /> */}

    </main>
  )
}
//Destructuring Props
function Pizza({name, ingredients, photoName, price , soldOut}){
  return (
    <div className={`pizza ${soldOut ? "sold-out" : ""}`}> 
          <img src={photoName} alt={name} />
          <div>
            <h3>{name}</h3>
            <p>{ingredients}</p>
            <span>{soldOut ? "SOLO OUT" : soldOut}</span>
          
          </div>
      
    </div>
    );
}

function Footer(){
  
  const hour = new Date().getHours();
  const openHour = 12;
  const closeHour = 22;
  const isOpen = hour>=openHour&&hour<=closeHour;
  // if (hour>=openHour&&hour<=closeHour)alert("we'r currently open!"); else
  // alert("Sorry we're closed");
  return (

    <footer className='footer'>
    {isOpen ? (
      <div className='order'>
        <p>We're currently open until {closeHour}:00. Come visit us or order online.</p>
        <button className='btn'>Order</button>
      </div>
    ) : (<p>we're happy to welcome you between{openHour}:00 and {closeHour}:00</p>)
    }  </footer>
  );
}


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals


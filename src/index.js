import React, {useState} from "react";
import ReactDOM from "react-dom/client";
import "./index.css"

function App() { // App is the parent component and MyComponent is the child component
    // Return a JSX (JavaScript XML)
    // declaritive 

    const [cart, setCart] = useState([]);
    
    const currentHour = new Date().getHours();
    const isOpen = currentHour >= 10 && currentHour < 2;

    const addToCart = (pizza) => {
      setCart([...cart, pizza]);
    };
    const removeFromCart = (index) => {
    const newCart = cart.filter((_, i) => i !== index);
    setCart(newCart);
    };

    const getTotalPrice = () => {
    return cart.reduce((total, pizza) => total + pizza.price, 0);
    };


  return (
    <div className="container">
      <Header cartCount={cart.length} />
      <Menu />
      <div className="pizza-grid">
        <Pizza1 onAddToCart={() => addToCart({ name: "Focaccia Pizza", price: 10.99 })} isOpen={isOpen} />
        <Pizza2 onAddToCart={() => addToCart({ name: "Funghi Pizza", price: 12.99 })} isOpen={isOpen} />
        <Pizza3 onAddToCart={() => addToCart({ name: "Margherita Pizza", price: 9.99 })} isOpen={isOpen} />
        <Pizza4 onAddToCart={() => addToCart({ name: "Prosciutto Pizza", price: 14.99 })} isOpen={isOpen} />
        <Pizza5 onAddToCart={() => addToCart({ name: "Salamino Pizza", price: 11.99 })} isOpen={isOpen} />
        <Pizza6 onAddToCart={() => addToCart({ name: "Spinaci Pizza", price: 13.99 })} isOpen={isOpen} />
      </div>
      <Cart cart={cart} onRemoveFromCart={removeFromCart} totalPrice={getTotalPrice()} isOpen={isOpen} />
      <Footer isOpen={isOpen} />
    </div>
  );
}



function Header({ cartCount }) {
  return (
    <header className="header">
      <h1>RUOXI'S PIZZA CO.</h1>
      {cartCount > 0 && (
        <div style={{
          position: 'absolute',
          top: '20px',
          right: '20px',
          backgroundColor: '#edc84b',
          color: '#252525',
          borderRadius: '50%',
          width: '30px',
          height: '30px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '1.4rem',
          fontWeight: 'bold'
        }}>
          {cartCount}
        </div>
      )}
    </header>
  );
}


function Pizza1( {onAddToCart, isOpen} ) {
  return (
    <div className="pizza">
      <img 
        src="\pizza\focaccia.jpg"
        alt="focaccia pizza"
        style={{ 
          width: "200px", 
          height: "auto",
          borderRadius: "100px"
        }}
      />
      <h2 style ={{ color: "orange", fontSize: "48px", textTransform: "uppercase"}}>focaccia pizza</h2>
      
      <p>marinara sauce, cheese, basil, onions, mushrooms, pepperoni</p>
      <span>$10.99</span>
      <button 
        onClick={onAddToCart}
        disabled={!isOpen}
        className={`order-button ${!isOpen ? 'disabled' : ''}`}
        style={{ marginLeft: 'auto' }}
      >
        {isOpen ? "Add to Cart" : "Closed"}
      </button>
    </div>
  );
}

function Pizza2( {onAddToCart, isOpen} ) {
  return (
    <div className="pizza">
      <img 
        src="\pizza\funghi.jpg"
        alt="funghi pizza"
        style={{ 
          width: "200px", 
          height: "auto",
          borderRadius: "100px"
        }}
      />
      <h2 style ={{ color: "orange", fontSize: "48px", textTransform: "uppercase"}}>funghi pizza</h2>
      
      <p>tomato sauce, olive oil, gralic, parsely, parmesan, onions</p>
      <span>$12.99</span>
      <button 
        onClick={onAddToCart}
        disabled={!isOpen}
        className={`order-button ${!isOpen ? 'disabled' : ''}`}
        style={{ marginLeft: 'auto' }}
      >
        {isOpen ? "Add to Cart" : "Closed"}
      </button>
    </div>
  );
}

function Pizza3( {onAddToCart, isOpen} ) {
  return (
    <div className="pizza">
      <img 
        src="\pizza\margherita.jpg"
        alt="margherita pizza"
        style={{ 
          width: "200px", 
          height: "auto",
          borderRadius: "100px"
        }}
      />
      <h2 style ={{ color: "orange", fontSize: "48px", textTransform: "uppercase"}}>margherita pizza</h2>   
      <p>tomato sauce, mozzarella, basil</p>
      <span>$9.99</span>
      <button 
        onClick={onAddToCart}
        disabled={!isOpen}
        className={`order-button ${!isOpen ? 'disabled' : ''}`}
        style={{ marginLeft: 'auto' }}
      >
        {isOpen ? "Add to Cart" : "Closed"}
      </button>
    </div>
  );
}

function Pizza4( {onAddToCart, isOpen} ) {
  return (
    <div className="pizza">
      <img 
        src="\pizza\prosciutto.jpg"
        alt="spinaci pizza"
        style={{ 
          width: "200px", 
          height: "auto",
          borderRadius: "100px"
        }}
      />
      <h2 style ={{ color: "orange", fontSize: "48px", textTransform: "uppercase"}}>prosciutto pizza</h2>      
      <p>Mozzarella, prosciutto, arugula</p>
      <span>$14.99</span>
      <button 
        onClick={onAddToCart}
        disabled={!isOpen}
        className={`order-button ${!isOpen ? 'disabled' : ''}`}
        style={{ marginLeft: 'auto' }}
      >
        {isOpen ? "Add to Cart" : "Closed"}
      </button>
    </div>
  );
}


function Pizza5( {onAddToCart, isOpen} ) {
  return (
    <div className="pizza">
      <img 
        src="/pizza/salamino.jpg"
        alt="salamino pizza"
        style={{ 
          width: "200px", 
          height: "auto",
          borderRadius: "100px"
        }}
      />
      <h2 style ={{ color: "orange", fontSize: "48px", textTransform: "uppercase"}}>salamino pizza</h2>     
      <p>tomato sauce, mozzarella cheese, salami</p>
      <span>$11.99</span>
      <button 
        onClick={onAddToCart}
        disabled={!isOpen}
        className={`order-button ${!isOpen ? 'disabled' : ''}`}
        style={{ marginLeft: 'auto' }}
      >
        {isOpen ? "Add to Cart" : "Closed"}
      </button>
    </div>
  );
}


function Pizza6( {onAddToCart, isOpen} ) {
  return (
    <div className="pizza">
      <img 
        src="\pizza\spinaci.jpg"
        alt="spinaci pizza"
        style={{ 
          width: "200px", 
          height: "auto",
          borderRadius: "100px"
        }}
      />
      <h2 style ={{ color: "orange", fontSize: "48px", textTransform: "uppercase"}}>spinaci pizza</h2>
      <p>spinach, ricotta cheese, garlic, mozarella, olive oil</p>
      <span>$13.99</span>
      <button 
        onClick={onAddToCart}
        disabled={!isOpen}
        className={`order-button ${!isOpen ? 'disabled' : ''}`}
        style={{ marginLeft: 'auto' }}
      >
        {isOpen ? "Add to Cart" : "Closed"}
      </button>
    </div>
  );
}


function Menu() {
  return (
    <div className="menu">  {}
      <h2>Our Menu</h2>
      <p>Authentic Italian cuisine. 6 creative dishes to choose from. All from our stone oven, all organic, all delicious.</p>
    </div>
  );
}

function Cart({ cart, onRemoveFromCart, totalPrice, isOpen }) {
  return (
    <div className="cart" style={{
      margin: '20px 0',
      padding: '20px',
      border: '1px solid #ddd',
      borderRadius: '10px',
      backgroundColor: '#f9f9f9',
      width: '100%',
      maxWidth: '600px'
    }}>
      <h2>Your Cart ({cart.length} items)</h2>
      {cart.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <>
          {cart.map((pizza, index) => (
            <div key={index} style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '10px 0',
              borderBottom: '1px solid #eee'
            }}>
              <span>{pizza.name}</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span>${pizza.price.toFixed(2)}</span>
                <button 
                  onClick={() => onRemoveFromCart(index)}
                  style={{
                    background: 'none',
                    border: '1px solid #ccc',
                    borderRadius: '3px',
                    padding: '5px 10px',
                    cursor: 'pointer'
                  }}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
          <div style={{ fontSize: '1.2rem', fontWeight: 'bold', marginTop: '10px' }}>
            Total: ${totalPrice.toFixed(2)}
          </div>
          <button 
            style={{
              backgroundColor: isOpen ? '#edc84b' : '#ccc',
              color: 'inherit',
              border: 'none',
              padding: '10px 20px',
              borderRadius: '5px',
              cursor: isOpen ? 'pointer' : 'not-allowed',
              marginTop: '10px'
            }}
            disabled={!isOpen || cart.length === 0}
          >
            {isOpen ? "Place Order" : "Restaurant Closed"}
          </button>
        </>
      )}
    </div>
  );
}

function Footer() {
  const currentHour = new Date().getHours();
  const isOpen = currentHour >= 10 && currentHour < 24;
  return(
    <footer className="footer">
      {isOpen ? "We're currently open" : "Sorry we're closed"}
    </footer>
  )
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />)
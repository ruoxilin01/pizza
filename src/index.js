import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css"

function App() { // App is the parent component and MyComponent is the child component
    // Return a JSX (JavaScript XML)
    // declaritive 
    return (
    <div className="container">
        <Header />
        <Menu /> 
        <div className="pizza-grid">
          <Pizza1 />
          <Pizza2 />
          <Pizza3 />
          <Pizza4 />
          <Pizza5 />
          <Pizza6 />
        </div> 
      <Footer />
    </div>
    );
}



function Header() {
    return(
    <>
      <h1>RUOXI'S PIZZA CO.</h1>
    </>);
}
function Pizza1() {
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
    </div>
  );
}

function Pizza2() {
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
      </div>
  );
}

function Pizza3() {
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
    </div>
  );
}

function Pizza4() {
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
    </div>
  );
}


function Pizza5() {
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
    </div>
  );
}


function Pizza6() {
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

function Footer() {
  const currentHour = new Date().getHours();
  const isOpen = currentHour >= 10 && currentHour <= 22;
  return(
    <footer className="footer">
      {isOpen ? "We're currently open" : "Sorry we're closed"}
    </footer>
  )
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />)
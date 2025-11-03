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
        <Pizza1 />
        <Pizza2 />
        <Pizza3 />
        <Pizza4 />
        <Pizza5 />
        <Pizza6 />
        <Footer />
    </div>
    );
}



function Header() {
    return(
    <>
      <h1>Ruoxi's Pizza Co.</h1>
    </>);
}
function Pizza1() {
  return (
    <>
    <h2 style ={{ color: "orange", fontsize: "48px", textTransform: "uppercase"}}>focaccia pizza</h2>
    <p>marinara sauce, cheese, basil, onions, mushrooms, pepperoni</p>
    <img 
      src="\pizza\focaccia.jpg"
      alt="focaccia pizza"
      style={{ 
        width: "300px", 
        height: "auto",
        borderRadius: "8px"
      }}
    />
    </>
  );
}

function Pizza2() {
  return (
    <>
    <h2 style ={{ color: "orange", fontsize: "48px", textTransform: "uppercase"}}>funghi pizza</h2>
    <p>tomato sauce, olive oil, gralic, parsely, parmesan, onions</p>
    <img 
      src="\pizza\funghi.jpg"
      alt="funghi pizza"
      style={{ 
        width: "300px", 
        height: "auto",
        borderRadius: "8px"
      }}
    />
    </>
  );
}

function Pizza3() {
  return (
    <>
    <h2 style ={{ color: "orange", fontsize: "48px", textTransform: "uppercase"}}>margherita pizza</h2>
    <p>tomato sauce, mozzarella, basil</p>
    <img 
      src="\pizza\spinaci.jpg"
      alt="margherita pizza"
      style={{ 
        width: "300px", 
        height: "auto",
        borderRadius: "8px"
      }}
    />
    </>
  );
}

function Pizza4() {
  return (
    <>
    <h2 style ={{ color: "orange", fontsize: "48px", textTransform: "uppercase"}}>prosciutto pizza</h2>
    <p>mozzarella</p>
    <img 
      src="\pizza\prosciutto.jpg"
      alt="spinaci pizza"
      style={{ 
        width: "300px", 
        height: "auto",
        borderRadius: "8px"
      }}
    />
    </>
  );
}

function Pizza5() {
  return (
    <>
    <h2 style ={{ color: "orange", fontsize: "48px", textTransform: "uppercase"}}>salamino pizza</h2>
    <p>tomato sauce, mozzarella cheese, salami</p>
    <img 
      src="/pizza/salamino.jpg"
      alt="salamino pizza"
      style={{ 
        width: "300px", 
        height: "auto",
        borderRadius: "8px"
      }}
    />
    </>
  );
}





function Pizza6() {
  return (
    <>
    <h2 style ={{ color: "orange", fontsize: "48px", textTransform: "uppercase"}}>spinaci pizza</h2>
    <p>spinach, ricotta cheese, garlic, mozarella, olive oil</p>
    <img 
      src="\pizza\spinaci.jpg"
      alt="spinaci pizza"
      style={{ 
        width: "300px", 
        height: "auto",
        borderRadius: "8px"
      }}
    />
    </>
  );
}




function Menu() {
  return (
    <h2>Our Menu</h2>
  )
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
import React from "react";
import ReactDOM from "react-dom/client";


function App() { // App is the parent component and MyComponent is the child component
    // Return a JSX (JavaScript XML)
    // declaritive 
    return (
    <div>
      <h1>Ruoxi's Pizza Co.</h1>  
        <Header />
        <Pizza />
    </div>
    );
}

function Header() {
    return(
    <><h2>salamino pizza</h2>
    <p>tomato sauce, mozarella cheese, salami</p>

    </>);
}


function Pizza() {
  return (
    <img 
      src="/pizza/salamino.jpg"
      alt="salamino pizza"
      style={{ 
        width: "300px", 
        height: "auto",
        borderRadius: "8px"
      }}
    />
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />)
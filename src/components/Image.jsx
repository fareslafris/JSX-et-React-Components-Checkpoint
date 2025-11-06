import React from "react";
import "../App.css";

function Image() {
  return (
    <div className="product-image-wrapper">
      <img
        src="https://images.unsplash.com/photo-1761005653849-74d20f95ecc2?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Q2FzcXVlJTIwQmx1ZXRvb3RoJTIwU29ueSUyMFdILTEwMDBYTTV8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=600"
        alt="Casque audio haut de gamme"
        className="product-image"
      />
    </div>
  );
}

export default Image;

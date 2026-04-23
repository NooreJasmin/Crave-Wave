import React, { useState, useEffect } from "react";
import { supabase } from "../lib/supabase";
import "../styles/HomemadeFood.css";

type Category = "All" | "Snacks" | "Meals" | "Desserts";

interface Girl {
  id: number;
  name: string;
  brand: string;
  address: string;
  mobile: string;
  image_url: string;
}

interface FoodItem {
  id: number;
  girlId: number;
  name: string;
  price: number;
  category: Category;
  img: string;
}

const HomemadeFood: React.FC = () => {

  const [girls, setGirls] = useState<Girl[]>([]);
  const [foods, setFoods] = useState<FoodItem[]>([]);

  const [selectedGirl, setSelectedGirl] = useState<Girl | null>(null);
  const [category, setCategory] = useState<Category>("All");

  const [showPopup, setShowPopup] = useState(false);
  const [popupText, setPopupText] = useState("");

  const [preOrderFood, setPreOrderFood] = useState<FoodItem | null>(null);
  const [orderTime, setOrderTime] = useState("");

  /* FETCH CHEFS */
  useEffect(() => {

    const fetchGirls = async () => {

      const { data, error } = await supabase
        .from("chefs")
        .select("*");

      if (error) console.error(error);
      else setGirls(data || []);
    };

    fetchGirls();

  }, []);

  /* FETCH FOODS */
  useEffect(() => {

    const fetchFoods = async () => {

      const { data, error } = await supabase
        .from("homemade_food")
        .select("*");

      if (error) {
        console.error(error);
      } else {

        const mapped = data.map((f: any) => ({
          id: f.id,
          girlId: f.chef_id,
          name: f.name,
          price: f.price,
          category: f.category,
          img: f.image_url
        }));

        setFoods(mapped);
      }

    };

    fetchFoods();

  }, []);

  /* FILTER FOODS */

  const filteredFoods = foods.filter((food) => {
    if (selectedGirl && food.girlId !== selectedGirl.id) return false;
    if (category !== "All" && food.category !== category) return false;
    return true;
  });

  /* ADD TO CART */

  const handleAddToCart = (food: FoodItem) => {

    const cart = JSON.parse(localStorage.getItem("cart") || "[]");

    const existingIndex = cart.findIndex(
      (item: any) => item.name === food.name && item.source === "homemade"
    );

    if (existingIndex !== -1) {
      cart[existingIndex].quantity += 1;
    } else {
      cart.push({
        name: food.name,
        price: food.price,
        img: food.img,
        quantity: 1,
        source: "homemade",
      });
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    setPopupText(`${food.name} added to cart 🛒`);
    setShowPopup(true);

    setTimeout(() => setShowPopup(false), 2000);
  };

  return (
    <div className="homemade-body">

      <header>
        <h1 className="page-title">Homemade Food</h1>
        <p>Fresh • Hygienic • Made with Love</p>
      </header>

      {!selectedGirl && (
        <div className="girl-row">

          {girls.map((girl) => (

            <img
              key={girl.id}
              src={girl.image_url}
              alt={girl.name}
              className="girl"
              onClick={() => setSelectedGirl(girl)}
            />

          ))}

        </div>
      )}

      {selectedGirl && (
        <>
          <button
            onClick={() => setSelectedGirl(null)}
            style={{ margin: "15px" }}
          >
            ⬅ Back
          </button>

          <div className="girl-card-left">

            <img
              src={selectedGirl.image_url}
              alt={selectedGirl.name}
              className="girl-avatar-left"
            />

            <div className="girl-details-left">

              <h2>{selectedGirl.brand}</h2>

              <p className="tagline">
                Authentic homemade Meals delivered fresh
              </p>

              <div className="meta">
                <p>👤 {selectedGirl.name}</p>
                <p>📍 {selectedGirl.address}</p>
                <p>📞 {selectedGirl.mobile}</p>
              </div>

            </div>

          </div>
        </>
      )}

      <div className="category">

        {(["All","Snacks","Meals","Desserts"] as Category[])
        .map((cat) => (

          <span
            key={cat}
            className={category === cat ? "active" : ""}
            onClick={() => setCategory(cat)}
          >
            {cat.toUpperCase()}
          </span>

        ))}

      </div>

      <div
        className="food-container"
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >

        {filteredFoods.map((food) => (

          <div className="food-card" key={food.id}>

            <img src={food.img} alt={food.name} />

            <h3>{food.name}</h3>

            <p>₹{food.price}</p>

            <button onClick={() => handleAddToCart(food)}>
              Add to Cart
            </button>

          </div>

        ))}

      </div>

      {showPopup && (
        <div className="cart-popup">
          {popupText}
        </div>
      )}

    </div>
  );
};

export default HomemadeFood;
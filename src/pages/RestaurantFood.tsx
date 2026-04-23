import React, { useState, useEffect } from "react";
import { supabase } from "../lib/supabase";

// Food interface
interface Food {
  name: string;
  category: "Meals" | "Snacks" | "Desserts";
  price: number;
  calories: number;
  protein: string;
  image: string;
}

const RestaurantFood: React.FC = () => {
  const [foods, setFoods] = useState<Food[]>([]);
  const [allFoods, setAllFoods] = useState<Food[]>([]);
  const [searchText, setSearchText] = useState("");

  // Fetch data from Supabase
  const fetchFoods = async () => {
    const { data, error } = await supabase
      .from("restaurant_food")
      .select("*");

    if (error) {
      console.error("Error fetching restaurant food:", error);
      return;
    }

    const formatted: Food[] = data.map((item: any) => ({
      name: item.name,
      category: item.category,
      price: item.price,
      calories: item.calories,
      protein: item.protein,
      image: item.image_url
    }));

    setFoods(formatted);
    setAllFoods(formatted);
  };

  useEffect(() => {
    fetchFoods();
  }, []);

  // Filter category
  const filterFood = (category: "All" | Food["category"]) => {
    if (category === "All") {
      setFoods(allFoods);
    } else {
      setFoods(allFoods.filter(food => food.category === category));
    }
  };

  // Add to cart
  const addToCart = (food: Food) => {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");

    const existingIndex = cart.findIndex(
      (item: any) => item.name === food.name && item.source === "restaurant"
    );

    if (existingIndex !== -1) {
      cart[existingIndex].quantity += 1;
    } else {
      cart.push({
        name: food.name,
        price: food.price,
        img: food.image,
        quantity: 1,
        source: "restaurant"
      });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    window.dispatchEvent(new Event("storage"));

    alert(`${food.name} added to cart! 🛒`);
  };

  const visibleFoods = foods.filter(food =>
    `${food.name} ${food.category} ${food.calories} ${food.protein}`
      .toLowerCase()
      .includes(searchText.toLowerCase())
  );

  return (
    <>
      <style>{`
        * { box-sizing: border-box; }
        html, body, #root { margin:0; padding:0; width:100%; height:100%; }
        body { font-family: Arial, sans-serif; background-color: #f5f5f5; }
        header { width: 100%; background-color: darkcyan; color: white; padding: 18px; text-align: center; }
        .categories { width: 100%; display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; margin: 15px 0; }
        .categories button { background-color: #023d48; color: white; border: none; padding: 8px 18px; border-radius: 20px; cursor: pointer; }
        .categories button:hover { background-color: darkcyan; }
        .container { width: 100%; display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 20px; padding: 20px; }
        .card { background: white; border-radius: 12px; box-shadow: 0 4px 10px rgba(0,0,0,0.15); padding: 15px; text-align: center; transition: transform 0.2s ease; }
        .card:hover { transform: translateY(-5px); }
        .card img { width: 100%; height: 180px; object-fit: cover; border-radius: 10px; }
        .price { color: green; font-weight: bold; }
        .nutrition { font-size: 14px; margin: 8px 0; }
        .card button { background-color: darkcyan; color: white; border: none; padding: 10px; border-radius: 6px; cursor: pointer; width: 100%; }
        .card button:hover { background-color: rgb(116, 243, 243); }
        .search-bar { width: 80%; max-width: 400px; padding: 8px 12px; border-radius: 8px; border: 1px solid #ccc; margin: 10px auto; display: block; }
      `}</style>

      <header>
        <h1>🍽️ Restaurant Food</h1>
      </header>

      <input
        className="search-bar"
        type="text"
        placeholder="Search food..."
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
      />

      <div className="categories">
        <button onClick={() => filterFood("All")}>All</button>
        <button onClick={() => filterFood("Snacks")}>Snacks</button>
        <button onClick={() => filterFood("Meals")}>Meals</button>
        <button onClick={() => filterFood("Desserts")}>Desserts</button>
      </div>

      <div className="container">
        {visibleFoods.map(food => (
          <div className="card" key={food.name}>
            <img src={food.image} alt={food.name} />
            <h3>{food.name}</h3>
            <p className="price">₹{food.price}</p>

            <div className="nutrition">
              <p>Calories: {food.calories} kcal</p>
              <p>Protein: {food.protein}</p>
            </div>

            <button onClick={() => addToCart(food)}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </>
  );
};

export default RestaurantFood;
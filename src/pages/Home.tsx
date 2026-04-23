import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";

type Category = "All" | "Meals" | "Snacks" | "Desserts";
type Source = "All" | "Homemade" | "Restaurant";

interface FoodItem {
  id: number;
  name: string;
  price: number;
  category: string;
  img: string;
  calories?: number;
  protein?: string;
  source: Source;
}

const Home: React.FC = () => {
  const navigate = useNavigate();

  const [foods, setFoods] = useState<FoodItem[]>([]);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const [activeSource, setActiveSource] = useState<Source>("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFoods = async () => {

      // fetch homemade food
      const { data: homemade, error: homemadeError } =
        await supabase.from("homemade_food").select("*");

      // fetch restaurant food
      const { data: restaurant, error: restaurantError } =
        await supabase.from("restaurant_food").select("*");

      if (homemadeError || restaurantError) {
        console.error("Supabase error:", homemadeError || restaurantError);
        setLoading(false);
        return;
      }

      const homemadeFoods: FoodItem[] =
        homemade?.map((food: any) => ({
          id: food.id,
          name: food.name,
          price: Number(food.price),
          category: food.category,
          calories: food.calories,
          protein: food.protein,
          source: "Homemade",
          img: food.image_url
        })) || [];

      const restaurantFoods: FoodItem[] =
        restaurant?.map((food: any) => ({
          id: food.id,
          name: food.name,
          price: Number(food.price),
          category: food.category,
          calories: food.calories,
          protein: food.protein,
          source: "Restaurant",
          img: food.image_url
        })) || [];

      // merge both
      const allFoods = [...homemadeFoods, ...restaurantFoods];

      setFoods(allFoods);
      setLoading(false);
    };

    fetchFoods();
  }, []);

  const filteredFoods = foods.filter((food) => {
    const text = `${food.name} ${food.category} ${food.source} ${food.calories ?? ""} ${food.protein ?? ""}`.toLowerCase();

    const searchMatch = text.includes(search.toLowerCase());

    const categoryMatch =
      activeCategory === "All" ||
      food.category.toLowerCase() === activeCategory.toLowerCase();

    const sourceMatch =
      activeSource === "All" ||
      food.source.toLowerCase() === activeSource.toLowerCase();

    return searchMatch && categoryMatch && sourceMatch;
  });

  const handleAddToCart = (item: FoodItem) => {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    cart.push(item);
    localStorage.setItem("cart", JSON.stringify(cart));
    navigate("/cart");
  };

  if (loading) {
    return <p style={{ textAlign: "center" }}>Loading foods...</p>;
  }

  return (
    <div style={{ padding: 20 }}>
      <h1 style={{ textAlign: "center" }}>Crave Wave 🍽️</h1>

      <input
        placeholder="Search food..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          width: "100%",
          padding: 12,
          margin: "15px 0",
          borderRadius: 8,
          border: "1px solid #ccc",
        }}
      />

      <div style={{ textAlign: "center", marginBottom: 10 }}>
        {(["All", "Homemade", "Restaurant"] as Source[]).map((src) => (
          <button
            key={src}
            onClick={() => setActiveSource(src)}
            style={btn(activeSource === src)}
          >
            {src}
          </button>
        ))}
      </div>

      <div style={{ textAlign: "center", marginBottom: 20 }}>
        {(["All", "Meals", "Snacks", "Desserts"] as Category[]).map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            style={btn(activeCategory === cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div
        
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
          gap: 20,
        }}
      >
        {filteredFoods.map((food) => (
          <div
            key={`${food.source}-${food.id}`}
            style={{
              background: "#fff",
              padding: 15,
              borderRadius: 10,
              minHeight: 360,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              boxShadow: "0 3px 8px rgba(0,0,0,0.1)"
            }}
          >
            <img
              src={food.img}
              alt={food.name}
              
              style={{
                width: "100%",
                height: 160,
                objectFit: "cover",
                borderRadius: 8
              }}
            />

            <h3>{food.name}</h3>

            <p style={{ color: "green" }}>₹{food.price}</p>

            <p style={{ fontSize: 13, color: "gray" }}>
              {food.source}
            </p>

            {food.calories && <p>Calories: {food.calories}</p>}
            {food.protein && <p>Protein: {food.protein}</p>}

            <button
              onClick={() => handleAddToCart(food)}
              
              style={{
                width: "100%",
                padding: 10,
                background: "darkcyan",
                color: "#fff",
                border: "none",
                borderRadius: 6
              }}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

const btn = (active: boolean) => ({
  margin: 5,
  padding: "8px 15px",
  background: active ? "darkcyan" : "#023d48",
  color: "white",
  border: "none",
  borderRadius: 6,
});

export default Home;
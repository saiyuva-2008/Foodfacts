import { useNavigate } from "react-router-dom";

export default function FoodCard({ food }) {
  const navigate = useNavigate();

  const handleClick = () => {
    if (food.code) {
      navigate(`/product/${food.code}`);
    }
  };

  return (
    <div className="card" onClick={handleClick}>
      {/* Product Image */}
      <img
        src={
          food.image_front_small_url ||
          "https://via.placeholder.com/100"
        }
        alt={food.product_name || "Food"}
        style={{ width: "100px", borderRadius: "8px" }}
      />

      {/* Product Info */}
      <div>
        <h3>{food.product_name || "No Name Available"}</h3>
        <p>{food.brands || "Unknown Brand"}</p>
      </div>
    </div>
  );
}
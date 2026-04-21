import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

export default function DetailPage({ saved, dispatch }) {
  const { barcode } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function fetchData() {
      try {
        const res = await axios.get(
          `https://world.openfoodfacts.org/api/v0/product/${barcode}.json`
        );

        if (!cancelled) {
          setProduct(res.data.product);
          setLoading(false);
        }
      } catch (err) {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    fetchData();

    return () => {
      cancelled = true;
    };
  }, [barcode]);

  if (loading) return <p>Loading...</p>;
  if (!product) return <p>No product found</p>;

  const isSaved = saved.some((p) => p.code === barcode);

  return (
    <div>
      <button onClick={() => navigate(-1)}>Back</button>

      <h2>{product.product_name}</h2>
      <p>{product.brands}</p>

      <h3>Nutrition</h3>
      <p>Calories: {product.nutriments?.energy}</p>
      <p>Fat: {product.nutriments?.fat}</p>
      <p>Sugar: {product.nutriments?.sugars}</p>
      <p>Protein: {product.nutriments?.proteins}</p>

      <button
        onClick={() =>
          dispatch({
            type: isSaved ? "REMOVE" : "ADD",
            product,
            code: product.code,
          })
        }
      >
        {isSaved ? "Remove" : "Save"}
      </button>
    </div>
  );
}
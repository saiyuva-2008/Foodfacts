import useFoodSearch from "../hooks/useFoodSearch";
import FoodCard from "../components/FoodCard";
import SearchBar from "../components/SearchBar";
import ErrorMessage from "../components/ErrorMessage";

export default function HomePage() {
  const { results, loading, error, searchFood } = useFoodSearch();

  return (
    <div>
      <SearchBar onSearch={searchFood} />

      {error && <ErrorMessage message={error} />}
      {loading && <p>Loading...</p>}

      <div>
        {results.map((item) => (
          <FoodCard key={item.code} food={item} />
        ))}
      </div>
    </div>
  );
}
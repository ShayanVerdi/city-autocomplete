import { useEffect } from "react";
import { useState } from "react";
import cities from "./cities.json";
import styles from "./Input.module.css";

const Input = ({ hint }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredCities, setFilteredCities] = useState([]);

  useEffect(() => {
    if (searchTerm === "") {
      setFilteredCities([]);
    } else {
      const filtered = cities.filter((city) => {
        return city.includes(searchTerm);
      });
      setFilteredCities(filtered);
    }
  }, [searchTerm]);

  const handleChange = (event) => {
    setSearchTerm(event.target.value);
  };

  return (
    <div className={styles.input}>
      <label htmlFor="input">{hint}</label>
      <input
        type="text"
        id="input"
        placeholder="Enter a city"
        value={searchTerm}
        onChange={handleChange}
      />
      {filteredCities.length > 0 && (
        <ul className={styles.suggestion}>
          {filteredCities.map((city) => (
            <li
              key={city}
              className={styles.suggestionItem}
              onClick={() => {
                setSearchTerm(city);
               setTimeout(() => setFilteredCities([]),0);
              }}
            >
              {city}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
export default Input;

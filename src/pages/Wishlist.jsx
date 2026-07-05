import { useEffect, useState } from "react";
import HotelCard from "../components/HotelCard";

export default function Wishlist() {
  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {
    const savedHotels =
      JSON.parse(localStorage.getItem("wishlist")) || [];

    setWishlist(savedHotels);
  }, []);

  function removeHotel(id) {
    const updated = wishlist.filter((hotel) => hotel.id !== id);

    setWishlist(updated);

    localStorage.setItem(
      "wishlist",
      JSON.stringify(updated)
    );
  }

  if (wishlist.length === 0) {
    return (
      <div className="empty-wishlist">

        <h1>❤️ Wishlist</h1>

        <h2>No Hotels Added Yet</h2>

        <p>
          Browse hotels and add your favourites.
        </p>

      </div>
    );
  }

  return (
    <div className="wishlist-page">

      <h1>❤️ My Wishlist</h1>

      {wishlist.map((hotel) => (

        <div
          key={hotel.id}
          className="wishlist-card"
        >

          <HotelCard hotel={hotel} />

          <button
            className="remove-btn"
            onClick={() => removeHotel(hotel.id)}
          >
            Remove
          </button>

        </div>

      ))}

    </div>
  );
}
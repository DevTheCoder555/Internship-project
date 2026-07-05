import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";

export default function HotelDetails() {
  const { id } = useParams();

  const [hotel, setHotel] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchHotel() {
      try {
        const res = await fetch(
          `https://demohotelsapi.pythonanywhere.com/hotels/${id}/`
        );

        const data = await res.json();

        console.log(data);

        // API returns hotel inside data
        setHotel(data.data || data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    fetchHotel();
  }, [id]);

  if (loading) return <h1>Loading...</h1>;

  if (!hotel) return <h1>Hotel not found</h1>;

  return (
    <div className="details-container">

      <img
        className="details-image"
        src={hotel.thumbnail}
        alt={hotel.name}
      />

      <div className="details-content">

        <h1>{hotel.name}</h1>

        <h2>₹ {hotel.price}</h2>

        <p>⭐ {hotel.rating}</p>

        <p>📍 {hotel.location}</p>

        <p className="details-description">
          {hotel.description}
        </p>

        <div className="details-buttons">

          <button className="book-btn">
            Book Now
          </button>

          <Link to="/">
            <button className="back-btn">
              ← Back to Hotels
            </button>
          </Link>

        </div>

      </div>

    </div>
  );
}
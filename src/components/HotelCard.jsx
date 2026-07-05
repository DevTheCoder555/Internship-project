import { Link } from "react-router-dom";

export default function HotelCard({ hotel }) {
  function addToWishlist() {
    let wishlist =
      JSON.parse(localStorage.getItem("wishlist")) || [];

    const exists = wishlist.find(
      (item) => item.id === hotel.id
    );

    if (exists) {
      alert("This hotel is already in your wishlist ❤️");
      return;
    }

    wishlist.push(hotel);

    localStorage.setItem(
      "wishlist",
      JSON.stringify(wishlist)
    );

    alert("Hotel added to Wishlist ❤️");
  }

  return (
    <div className="hotel-card">
      {/* Hotel Image */}
      <div className="hotel-image">
        <img
          src={hotel.thumbnail}
          alt={hotel.name}
        />

        <div className="rating-badge">
          ⭐ {hotel.rating}
        </div>
      </div>

      {/* Hotel Details */}
      <div className="hotel-content">
        <div className="hotel-header">
          <h2>{hotel.name}</h2>

          <h2 className="hotel-price">
            ₹ {hotel.price}
          </h2>
        </div>

        <p className="hotel-location">
          📍 {hotel.location}
        </p>

        <p className="hotel-description">
          {hotel.description?.slice(0, 180)}...
        </p>

        <div className="hotel-footer">
          <button
            className="wishlist-btn"
            onClick={addToWishlist}
          >
            ❤️ Add to Wishlist
          </button>

          <Link
            to={`/hotel/${hotel.id}`}
            style={{ textDecoration: "none" }}
          >
            <button className="details-btn">
              View Details →
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
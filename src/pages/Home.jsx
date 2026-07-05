import { useEffect, useMemo, useState } from "react";
import HotelCard from "../components/HotelCard";

const PAGE_SIZE = 12;

export default function Home() {
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("");

  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    async function fetchHotels() {
      try {
        const res = await fetch(
          "https://demohotelsapi.pythonanywhere.com/hotels/"
        );

        if (!res.ok) {
          throw new Error("Failed to fetch hotels");
        }

        const data = await res.json();

        setHotels(data.data || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    fetchHotels();
  }, []);

  // Search + Sort
  const filteredHotels = useMemo(() => {
    let temp = [...hotels];

    temp = temp.filter(
      (hotel) =>
        hotel.name.toLowerCase().includes(search.toLowerCase()) ||
        hotel.location.toLowerCase().includes(search.toLowerCase())
    );

    if (sort === "low-high") {
      temp.sort((a, b) => a.price - b.price);
    }

    if (sort === "high-low") {
      temp.sort((a, b) => b.price - a.price);
    }

    return temp;
  }, [hotels, search, sort]);

  const totalPages = Math.ceil(filteredHotels.length / PAGE_SIZE);

  const start = (currentPage - 1) * PAGE_SIZE;

  const currentHotels = filteredHotels.slice(
    start,
    start + PAGE_SIZE
  );

  // Show only 5 page numbers
  const visiblePages = 5;

  let pageStart = Math.max(1, currentPage - 2);
  let pageEnd = Math.min(
    totalPages,
    pageStart + visiblePages - 1
  );

  if (pageEnd - pageStart < visiblePages - 1) {
    pageStart = Math.max(
      1,
      pageEnd - visiblePages + 1
    );
  }

  if (loading) {
    return (
      <h1
        style={{
          textAlign: "center",
          marginTop: "100px",
        }}
      >
        Loading Hotels...
      </h1>
    );
  }

  return (
    <>
      {/* Hero */}

      <section className="hero">
        <h1>Find Your Dream Hotel</h1>

        <p>Book premium hotels at the best prices.</p>

        <div className="hero-controls">
          <input
            type="text"
            placeholder="Search hotels or location..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(1);
            }}
          />

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="">Sort By</option>

            <option value="low-high">
              Price: Low → High
            </option>

            <option value="high-low">
              Price: High → Low
            </option>
          </select>
        </div>
      </section>

      {/* Hotels */}

      <div className="hotel-list">
        {currentHotels.length > 0 ? (
          currentHotels.map((hotel) => (
            <HotelCard
              key={hotel.id}
              hotel={hotel}
            />
          ))
        ) : (
          <h2
            style={{
              textAlign: "center",
              marginTop: "50px",
            }}
          >
            No Hotels Found
          </h2>
        )}
      </div>

      {/* Pagination */}

      {totalPages > 1 && (
        <div className="pagination">
          <button
            disabled={currentPage === 1}
            onClick={() =>
              setCurrentPage((prev) => prev - 1)
            }
          >
            ← Previous
          </button>

          {pageStart > 1 && (
            <>
              <button onClick={() => setCurrentPage(1)}>
                1
              </button>

              {pageStart > 2 && <span>...</span>}
            </>
          )}

          {Array.from(
            { length: pageEnd - pageStart + 1 },
            (_, i) => pageStart + i
          ).map((page) => (
            <button
              key={page}
              className={
                currentPage === page
                  ? "active-page"
                  : ""
              }
              onClick={() =>
                setCurrentPage(page)
              }
            >
              {page}
            </button>
          ))}

          {pageEnd < totalPages && (
            <>
              {pageEnd < totalPages - 1 && (
                <span>...</span>
              )}

              <button
                onClick={() =>
                  setCurrentPage(totalPages)
                }
              >
                {totalPages}
              </button>
            </>
          )}

          <button
            disabled={currentPage === totalPages}
            onClick={() =>
              setCurrentPage((prev) => prev + 1)
            }
          >
            Next →
          </button>
        </div>
      )}
    </>
  );
}
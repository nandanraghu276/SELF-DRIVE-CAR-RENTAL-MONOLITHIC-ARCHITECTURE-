import { useEffect, useState } from "react";
import "./App.css";
import heroCar from "./assets/Luxury Cars at a Mountain Sunrise.png";

function App() {
  const [cars, setCars] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [fuelFilter, setFuelFilter] = useState("All");
  const [sortOption, setSortOption] = useState("Default");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [carReviews, setCarReviews] = useState({});
  const [reviewBooking, setReviewBooking] = useState(null);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState("");
  const [reviewedBookings, setReviewedBookings] = useState([]);
  const [selectedCar, setSelectedCar] = useState(null);
  const [selectedCarDetails, setSelectedCarDetails] = useState(null);
  const [pickupDate, setPickupDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [bookings, setBookings] = useState([]);
  const [otp, setOtp] = useState("");
  const [showOtp, setShowOtp] = useState(false);
  const [bookingData, setBookingData] = useState(null);
  const [adminBookings, setAdminBookings] = useState([]);
  const [bookingFilter, setBookingFilter] = useState("All");
  const [bookingLoading, setBookingLoading] = useState(false);
  const [bookingError, setBookingError] = useState("");
  const [showLogin, setShowLogin] = useState(false);

  const [loggedInUser, setLoggedInUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [showRegister, setShowRegister] = useState(false);

  useEffect(() => {
    fetch("http://localhost:8080/api/cars")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch cars");
        }
        return response.json();
      })
      .then((data) => {
        setCars(data);
        setLoading(false);

        data.forEach((car) => {
          fetchCarReviews(car.id);
        });
      })
      .catch(() => {
        setError("Unable to load cars. Please check the backend server.");
        setLoading(false);
      });
  }, []);

  const fetchBookings = async () => {
    setBookingLoading(true);
    setBookingError("");

    try {
      const response = await fetch("http://localhost:8080/api/bookings", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      if (!response.ok) {
        throw new Error("Unable to fetch bookings.");
      }

      const data = await response.json();
      console.log("User email:", loggedInUser?.email);
      console.log("First booking:", data[0]);

      const userBookings = loggedInUser
        ? data.filter(
            (booking) =>
              booking.customerEmail?.trim().toLowerCase() ===
              loggedInUser.email?.trim().toLowerCase(),
          )
        : [];

      setBookings(userBookings);
      console.log("Logged in user:", loggedInUser);
      console.log("All bookings from API:", data);
      console.log("Filtered user bookings:", userBookings);
    } catch (err) {
      setBookingError(err.message);
    } finally {
      setBookingLoading(false);
    }
  };
  useEffect(() => {
    if (loggedInUser && localStorage.getItem("token")) {
      fetchBookings();
    } else {
      setBookings([]);
    }
  }, [loggedInUser]);
  useEffect(() => {
    if (selectedCar) {
      document.getElementById("booking-form")?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }
  }, [selectedCar]);
  const handleBooking = async (event) => {
    event.preventDefault();

    const form = event.currentTarget;

    const pickup = form.elements["pickupDate"].value;
    const returnD = form.elements["returnDate"].value;

    if (!pickup || !returnD || returnD <= pickup) {
      alert("Return date must be after pickup date.");
      return;
    }

    const data = {
      car: { id: selectedCar.id },
      customerName: form.elements["customerName"].value,
      customerEmail: form.elements["customerEmail"].value,
      pickupDate: pickup,
      returnDate: returnD,
      paymentOption: form.elements["paymentOption"].value,
    };

    try {
      const response = await fetch("http://localhost:8080/api/auth/send-otp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: data.customerEmail,
        }),
      });

      const result = await response.text();

      if (!response.ok) {
        throw new Error(result || "Unable to send OTP");
      }

      setBookingData(data);
      setShowOtp(true);

      alert("OTP sent to your registered email!");
    } catch (err) {
      alert(err.message || "Unable to send OTP.");
    }
  };
  const handleVerifyOtp = async () => {
    if (!otp || otp.length !== 6) {
      alert("Please enter a valid 6-digit OTP.");
      return;
    }

    try {
      // Step 1: Verify OTP
      const otpResponse = await fetch(
        "http://localhost:8080/api/auth/verify-otp",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: bookingData.customerEmail,
            otp: otp,
          }),
        },
      );

      const otpResult = await otpResponse.text();

      if (!otpResponse.ok) {
        throw new Error(otpResult || "OTP verification failed");
      }

      // Step 2: Create booking
      const bookingResponse = await fetch(
        "http://localhost:8080/api/bookings",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
          body: JSON.stringify(bookingData),
        },
      );

      const bookingResult = await bookingResponse.json();

      if (!bookingResponse.ok) {
        throw new Error(
          bookingResult.message || bookingResult.error || "Booking failed",
        );
      }

      alert(`Booking successful! Booking ID: ${bookingResult.id}`);

      await fetchBookings();

      setOtp("");
      setShowOtp(false);
      setBookingData(null);
      setSelectedCar(null);
    } catch (err) {
      alert(err.message || "Something went wrong.");
    }
  };
  const fetchCarReviews = async (carId) => {
    try {
      const response = await fetch(
        `http://localhost:8080/api/reviews/car/${carId}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        },
      );

      if (!response.ok) {
        throw new Error("Failed to fetch reviews");
      }

      const data = await response.json();

      setCarReviews((prev) => ({
        ...prev,
        [carId]: data,
      }));
      setReviewedBookings((prev) =>
        Array.from(
          new Set([
            ...prev,
            ...data.map((review) => review.booking?.id).filter(Boolean),
          ]),
        ),
      );
    } catch (err) {
      console.error("Error fetching reviews:", err);
    }
  };
  const filteredCars = cars.filter((car) => {
    const matchesSearch =
      car.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
      car.model.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesFuel = fuelFilter === "All" || car.fuelType === fuelFilter;

    return matchesSearch && matchesFuel;
  });

  const sortedCars = [...filteredCars];

  if (sortOption === "LowToHigh") {
    sortedCars.sort((a, b) => a.pricePerDay - b.pricePerDay);
  }

  if (sortOption === "HighToLow") {
    sortedCars.sort((a, b) => b.pricePerDay - a.pricePerDay);
  }
  const filteredBookings =
    bookingFilter === "All"
      ? bookings
      : bookings.filter((booking) => booking.status === bookingFilter);
  const confirmedCount = bookings.filter(
    (booking) => booking.status === "CONFIRMED",
  ).length;

  const cancelledCount = bookings.filter(
    (booking) => booking.status === "CANCELLED",
  ).length;
  return (
    <div className="app">
      <nav className="navbar">
        <h2>DriveEase</h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#cars">Our Cars</a>
          <a href="#bookings">My Bookings</a>

          {loggedInUser ? (
            <div className="user-menu">
              <span className="user-name">Hi, {loggedInUser.name}</span>

              {loggedInUser.role === "ADMIN" && (
                <a href="#admin-dashboard" className="admin-link">
                  Admin Dashboard
                </a>
              )}

              <button
                className="login-btn"
                onClick={() => {
                  localStorage.removeItem("token");
                  localStorage.removeItem("user");
                  setLoggedInUser(null);
                  alert("Logged out successfully");
                }}
              >
                Logout
              </button>
            </div>
          ) : (
            <button className="login-btn" onClick={() => setShowLogin(true)}>
              Login
            </button>
          )}
        </div>
      </nav>
      {showLogin && (
        <div className="login-overlay" onClick={() => setShowLogin(false)}>
          <div className="login-modal" onClick={(e) => e.stopPropagation()}>
            <button
              className="login-close"
              onClick={() => setShowLogin(false)}
              aria-label="Close login"
            >
              &times;
            </button>

            <h2>Welcome Back!</h2>
            <p>Login to your DriveEase account</p>
            <p>
              Don't have an account?{" "}
              <button
                type="button"
                className="signup-link"
                onClick={() => {
                  setShowLogin(false);
                  setShowRegister(true);
                }}
              >
                Sign Up
              </button>
            </p>

            <form
              onSubmit={async (e) => {
                e.preventDefault();

                const email = e.target.email.value;
                const password = e.target.password.value;

                try {
                  const response = await fetch(
                    "http://localhost:8080/api/auth/login",
                    {
                      method: "POST",
                      headers: {
                        "Content-Type": "application/json",
                      },
                      body: JSON.stringify({ email, password }),
                    },
                  );

                  const data = await response.json();

                  if (!response.ok) {
                    alert(data.error || "Login failed");
                    return;
                  }
                  localStorage.setItem("token", data.token);
                  setLoggedInUser(data);
                  localStorage.setItem("user", JSON.stringify(data));
                  setShowLogin(false);
                  alert(`Welcome, ${data.name}!`);
                } catch (error) {
                  alert("Backend server se connect nahi ho pa raha.");
                }
              }}
            >
              <label htmlFor="login-email">Email</label>
              <input
                id="login-email"
                name="email"
                type="email"
                placeholder="Enter your email"
                required
              />

              <label htmlFor="login-password">Password</label>
              <input
                id="login-password"
                name="password"
                type="password"
                placeholder="Enter your password"
                required
              />

              <button type="submit" className="login-submit">
                Login
              </button>
            </form>
          </div>
        </div>
      )}
      {showRegister && (
        <div className="login-overlay" onClick={() => setShowRegister(false)}>
          <div className="login-modal" onClick={(e) => e.stopPropagation()}>
            <button
              className="login-close"
              onClick={() => setShowRegister(false)}
            >
              &times;
            </button>

            <h2>Create Account</h2>
            <p>Join DriveEase today!</p>
            <p>
              Already have an account?{" "}
              <button
                type="button"
                className="signup-link"
                onClick={() => {
                  setShowRegister(false);
                  setShowLogin(true);
                }}
              >
                Login
              </button>
            </p>

            <form
              onSubmit={async (e) => {
                e.preventDefault();

                const name = e.target.name.value;
                const email = e.target.email.value;
                const password = e.target.password.value;

                try {
                  const response = await fetch(
                    "http://localhost:8080/api/auth/register",
                    {
                      method: "POST",
                      headers: {
                        "Content-Type": "application/json",
                      },
                      body: JSON.stringify({ name, email, password }),
                    },
                  );

                  const data = await response.json();

                  if (!response.ok) {
                    alert(data.error || "Registration failed");
                    return;
                  }

                  alert("Registration successful! Please login.");
                  setShowRegister(false);
                  setShowLogin(true);
                } catch (error) {
                  alert("Backend server se connect nahi ho pa raha.");
                }
              }}
            >
              <label htmlFor="register-name">Full Name</label>
              <input
                id="register-name"
                name="name"
                type="text"
                placeholder="Enter your full name"
                required
              />

              <label htmlFor="register-email">Email</label>
              <input
                id="register-email"
                name="email"
                type="email"
                placeholder="Enter your email"
                required
              />

              <label htmlFor="register-password">Password</label>
              <input
                id="register-password"
                name="password"
                type="password"
                placeholder="Create a password"
                minLength={8}
                required
              />

              <button type="submit" className="login-submit">
                Create Account
              </button>
            </form>
          </div>
        </div>
      )}

      <section
        className="hero"
        id="home"
        style={{
          backgroundImage: `linear-gradient(
      90deg,
      rgba(255, 255, 255, 0.92) 0%,
      rgba(255, 255, 255, 0.65) 45%,
      rgba(255, 255, 255, 0.05) 100%
    ), url("${heroCar}")`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="hero-content">
          <p className="tagline">YOUR JOURNEY, YOUR RULES</p>

          <h1>
            Find Your Perfect
            <br />
            <span>Drive.</span>
          </h1>

          <p className="hero-description">
            Explore our collection of cars and enjoy a comfortable self-drive
            experience.
          </p>

          <a href="#cars" className="primary-btn">
            Explore Cars →
          </a>
        </div>
      </section>

      <section className="cars-section" id="cars">
        {selectedCar && (
          <div className="booking-form" id="booking-form">
            <h2>Book Your Car</h2>

            <p>
              Selected Car: {selectedCar.brand} {selectedCar.model}
            </p>

            <p>Price per day: ₹{selectedCar.pricePerDay}</p>

            <form onSubmit={handleBooking}>
              <label>
                Your Name
                <input
                  type="text"
                  name="customerName"
                  placeholder="Enter your full name"
                  required
                />
              </label>

              <label>
                Your Email
                <input
                  type="email"
                  name="customerEmail"
                  placeholder="Enter your email"
                  value={loggedInUser?.email || ""}
                  readOnly
                  required
                />
              </label>

              <label>
                Pickup Date
                <input
                  type="date"
                  name="pickupDate"
                  min={new Date().toLocaleDateString("en-CA")}
                  required
                  value={pickupDate}
                  onChange={(e) => {
                    setPickupDate(e.target.value);

                    if (returnDate && e.target.value >= returnDate) {
                      setReturnDate("");
                    }
                  }}
                />
              </label>

              <label>
                Return Date
                <input
                  type="date"
                  name="returnDate"
                  min={pickupDate || new Date().toLocaleDateString("en-CA")}
                  required
                  value={returnDate}
                  onChange={(e) => setReturnDate(e.target.value)}
                />
              </label>
              <label>
                Payment Option
                <select name="paymentOption" defaultValue="PAY_LATER" required>
                  <option value="PAY_NOW">Book Now & Pay Now</option>
                  <option value="PAY_LATER">Book Now & Pay Later</option>
                </select>
              </label>

              {!showOtp && (
                <button type="submit" className="primary-btn">
                  Continue Booking
                </button>
              )}

              {showOtp && (
                <div className="otp-verification">
                  <label>
                    Enter 6-digit OTP
                    <input
                      type="text"
                      value={otp}
                      onChange={(e) =>
                        setOtp(e.target.value.replace(/\D/g, ""))
                      }
                      maxLength={6}
                      inputMode="numeric"
                      placeholder="Enter OTP"
                    />
                  </label>

                  <button
                    type="button"
                    className="primary-btn"
                    onClick={handleVerifyOtp}
                  >
                    Verify OTP & Confirm Booking
                  </button>
                </div>
              )}
            </form>
          </div>
        )}

        <p className="section-label">OUR COLLECTION</p>
        <h2>Choose Your Ride</h2>
        <p className="section-description">The right car for every journey.</p>
        <div className="car-filters">
          <input
            type="text"
            placeholder="Search by brand or model..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <select
            value={fuelFilter}
            onChange={(e) => setFuelFilter(e.target.value)}
          >
            <option value="All">All Fuel Types</option>
            <option value="Petrol">Petrol</option>
            <option value="Diesel">Diesel</option>
            <option value="Electric">Electric</option>
          </select>
          <select
            value={sortOption}
            onChange={(e) => setSortOption(e.target.value)}
          >
            <option value="Default">Sort by Price</option>
            <option value="LowToHigh">Price: Low to High</option>
            <option value="HighToLow">Price: High to Low</option>
          </select>
        </div>
        {loading && <p>Loading cars...</p>}
        {error && <p className="error-message">{error}</p>}
        {!loading && !error && cars.length > 0 && filteredCars.length === 0 && (
          <div className="empty-cars">
            <h3>No cars found</h3>
            <p>Try another brand or fuel type.</p>
          </div>
        )}
        {!loading && !error && cars.length === 0 && (
          <div className="empty-cars">
            <h3>No cars available</h3>
            <p>Please check back later for available cars.</p>
          </div>
        )}
        {!loading && !error && cars.length > 0 && (
          <div className="cars-grid">
            {sortedCars.map((car) => (
              <div className="car-card" key={car.id}>
                <div className="car-image-placeholder">
                  <img src={car.imageUrl} alt={`${car.brand} ${car.model}`} />
                </div>

                <div className="car-details">
                  <h3>
                    {car.brand} {car.model}
                  </h3>

                  <p>Fuel: {car.fuelType}</p>
                  {carReviews[car.id]?.length > 0 ? (
                    <div className="car-rating">
                      <span>
                        ⭐{" "}
                        {(
                          carReviews[car.id].reduce(
                            (sum, review) => sum + review.rating,
                            0,
                          ) / carReviews[car.id].length
                        ).toFixed(1)}{" "}
                        / 5
                      </span>

                      <span>({carReviews[car.id].length} reviews)</span>
                    </div>
                  ) : (
                    <p className="no-reviews">No reviews yet</p>
                  )}

                  <p>
                    <strong>₹{car.pricePerDay}</strong> / day
                  </p>

                  <p className={car.available ? "available" : "unavailable"}>
                    {car.available ? "Available" : "Currently unavailable"}
                  </p>
                  <button
                    className="secondary-btn"
                    onClick={() => setSelectedCarDetails(car)}
                  >
                    View Details
                  </button>

                  <button
                    className="primary-btn"
                    disabled={!car.available}
                    onClick={() => {
                      if (!loggedInUser) {
                        alert("Please login first to book a car.");
                        setShowLogin(true);
                        return;
                      }

                      setSelectedCar(car);
                    }}
                  >
                    Book Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
      <section className="bookings-section" id="bookings">
        <p className="section-label">YOUR BOOKINGS</p>
        <h2>My Bookings</h2>
        <div className="booking-counts">
          <span>All: {bookings.length}</span>
          <span>Confirmed: {confirmedCount}</span>
          <span>Cancelled: {cancelledCount}</span>
        </div>
        <p className="section-description">
          View your rental details and booking status.
        </p>

        <button
          className="primary-btn"
          onClick={fetchBookings}
          disabled={bookingLoading}
        >
          {bookingLoading ? "Loading..." : "View My Bookings"}
        </button>
        <select
          value={bookingFilter}
          onChange={(e) => setBookingFilter(e.target.value)}
        >
          <option value="All">All Bookings</option>
          <option value="CONFIRMED">Confirmed</option>
          <option value="CANCELLED">Cancelled</option>
        </select>

        {bookingError && <p className="error-message">{bookingError}</p>}

        {!bookingLoading && bookings.length === 0 && !bookingError && (
          <p className="empty-bookings">
            Click "View My Bookings" to load your bookings.
          </p>
        )}

        <div className="bookings-list">
          {filteredBookings.map((booking) => (
            <div
              className={`booking-row ${booking.status.toLowerCase()}`}
              key={booking.id}
            >
              <div className="booking-header">
                <h3>
                  {booking.car?.brand} {booking.car?.model}
                </h3>

                <span className="booking-id">Booking #{booking.id}</span>
              </div>
              <p>
                <strong>Name:</strong> {booking.customerName}
              </p>
              <p>
                <strong>Email:</strong> {booking.customerEmail}
              </p>
              <div className="rental-period">
                <div className="rental-date">
                  <span>Pickup</span>
                  <strong>{booking.pickupDate}</strong>
                </div>

                <div className="rental-date-arrow">→</div>

                <div className="rental-date">
                  <span>Return</span>
                  <strong>{booking.returnDate}</strong>
                </div>
              </div>
              {/* <p>
                <strong>Return:</strong> {booking.returnDate}
              </p> */}
              <p>
                <strong>Payment Option:</strong>{" "}
                {booking.paymentOption === "PAY_NOW"
                  ? "Book Now & Pay Now"
                  : booking.paymentOption === "PAY_LATER"
                    ? "Book Now & Pay Later"
                    : "Not specified"}
              </p>
              <p>
                <strong>Payment Status:</strong>{" "}
                {booking.paymentStatus || "PENDING"}
              </p>
              <div className="booking-status">
                <strong>Status:</strong>
                <span
                  className={`status-badge ${booking.status.toLowerCase()}`}
                >
                  {booking.status}
                </span>
              </div>

              {carReviews[booking.car?.id]
                ?.filter((review) => review.booking?.id === booking.id)
                .map((review) => (
                  <div className="booking-review" key={review.id}>
                    <h4>Your Review</h4>

                    <p className="review-stars">
                      {"⭐".repeat(review.rating)} ({review.rating}/5)
                    </p>

                    <p>{review.comment || "No comment provided."}</p>
                  </div>
                ))}

              {booking.status === "CONFIRMED" && (
                <button
                  className="cancel-booking-btn"
                  onClick={async () => {
                    if (!window.confirm("Cancel this booking?")) return;

                    try {
                      const response = await fetch(
                        `http://localhost:8080/api/bookings/${booking.id}/cancel`,
                        {
                          method: "PUT",
                          headers: {
                            Authorization: `Bearer ${localStorage.getItem("token")}`,
                          },
                        },
                      );

                      if (!response.ok) {
                        const errorText = await response.text();
                        console.log(
                          "Cancel API error:",
                          response.status,
                          errorText,
                        );

                        throw new Error(
                          `Unable to cancel booking. Status: ${response.status}`,
                        );
                      }

                      alert("Booking cancelled successfully.");
                      await fetchBookings();
                    } catch (err) {
                      alert(err.message);
                    }
                  }}
                >
                  Cancel Booking
                </button>
              )}
              {booking.status === "CONFIRMED" &&
                new Date(booking.returnDate) < new Date() &&
                !reviewedBookings.includes(booking.id) && (
                  <button
                    className="primary-btn"
                    onClick={() => {
                      setReviewBooking(booking);
                      setReviewRating(5);
                      setReviewComment("");
                    }}
                  >
                    Write a Review
                  </button>
                )}
            </div>
          ))}
        </div>
      </section>
      {reviewBooking && (
        <div className="login-overlay">
          <div className="login-modal review-modal">
            <button
              className="login-close"
              onClick={() => setReviewBooking(null)}
            >
              &times;
            </button>

            <h2>Write a Review</h2>

            <p>
              {reviewBooking.car?.brand} {reviewBooking.car?.model}
            </p>

            <label>Rating</label>
            <select
              value={reviewRating}
              onChange={(e) => setReviewRating(Number(e.target.value))}
            >
              <option value={5}>⭐⭐⭐⭐⭐ (5)</option>
              <option value={4}>⭐⭐⭐⭐ (4)</option>
              <option value={3}>⭐⭐⭐ (3)</option>
              <option value={2}>⭐⭐ (2)</option>
              <option value={1}>⭐ (1)</option>
            </select>

            <label>Comment</label>
            <textarea
              value={reviewComment}
              onChange={(e) => setReviewComment(e.target.value)}
              placeholder="Share your experience..."
              rows={4}
            />

            <button
              className="primary-btn"
              onClick={async () => {
                try {
                  const response = await fetch(
                    `http://localhost:8080/api/reviews/${reviewBooking.id}`,
                    {
                      method: "POST",
                      headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                      },
                      body: JSON.stringify({
                        rating: reviewRating,
                        comment: reviewComment,
                      }),
                    },
                  );

                  if (!response.ok) {
                    const errorText = await response.text();
                    throw new Error(errorText || "Failed to submit review");
                  }

                  alert("Review submitted successfully!");

                  setReviewBooking(null);
                  setReviewComment("");

                  fetchCarReviews(reviewBooking.car.id);
                  setReviewedBookings((prev) => [...prev, reviewBooking.id]);
                } catch (error) {
                  alert(error.message);
                }
              }}
            >
              Submit Review
            </button>
          </div>
        </div>
      )}
      {selectedCarDetails && (
        <div
          className="login-overlay"
          onClick={() => setSelectedCarDetails(null)}
        >
          <div
            className="login-modal car-details-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="login-close"
              onClick={() => setSelectedCarDetails(null)}
            >
              &times;
            </button>

            <img
              src={selectedCarDetails.imageUrl}
              alt={`${selectedCarDetails.brand} ${selectedCarDetails.model}`}
              className="details-car-image"
            />

            <div className="details-info">
              <h2>
                {selectedCarDetails.brand} {selectedCarDetails.model}
              </h2>

              <div className="details-grid">
                <div className="details-info-card">
                  <span>Rental Price</span>
                  <strong>₹{selectedCarDetails.pricePerDay} / day</strong>
                </div>

                <div className="details-info-card">
                  <span>Fuel Type</span>
                  <strong>{selectedCarDetails.fuelType}</strong>
                </div>

                <div className="details-info-card">
                  <span>Availability</span>
                  <strong
                    className={
                      selectedCarDetails.available ? "available" : "unavailable"
                    }
                  >
                    {selectedCarDetails.available ? "Available" : "Unavailable"}
                  </strong>
                </div>

                <div className="details-info-card">
                  <span>Total Bookings</span>
                  <strong>
                    {
                      bookings.filter(
                        (booking) => booking.car?.id === selectedCarDetails.id,
                      ).length
                    }
                  </strong>
                </div>
              </div>
            </div>

            {carReviews[selectedCarDetails.id]?.length > 0 && (
              <div className="details-rating">
                ⭐{" "}
                {(
                  carReviews[selectedCarDetails.id].reduce(
                    (sum, review) => sum + review.rating,
                    0,
                  ) / carReviews[selectedCarDetails.id].length
                ).toFixed(1)}
                /5 ({carReviews[selectedCarDetails.id].length} reviews)
              </div>
            )}
            {/* Total Bookings */}

            {/* Customer Reviews */}
            <div className="details-reviews">
              <h3>Customer Reviews</h3>

              {carReviews[selectedCarDetails.id]?.length > 0 ? (
                carReviews[selectedCarDetails.id].map((review) => (
                  <div className="details-review" key={review.id}>
                    <div className="details-review-header">
                      <div className="review-avatar">👤</div>

                      <div className="review-user">
                        <strong>Verified Renter</strong>
                        <span>
                          {review.createdAt
                            ? new Date(review.createdAt).toLocaleDateString()
                            : ""}
                        </span>
                      </div>

                      <div className="details-review-rating">
                        {"⭐".repeat(review.rating)}
                      </div>
                    </div>

                    <p className="details-review-comment">
                      {review.comment || "No comment provided."}
                    </p>
                  </div>
                ))
              ) : (
                <p className="no-details-reviews">No customer reviews yet.</p>
              )}
            </div>

            <button
              className="primary-btn"
              disabled={!selectedCarDetails.available}
              onClick={() => {
                if (!loggedInUser) {
                  setSelectedCarDetails(null);
                  setShowLogin(true);
                  return;
                }

                setSelectedCar(selectedCarDetails);
                setSelectedCarDetails(null);
              }}
            >
              Book Now
            </button>
          </div>
        </div>
      )}

      {loggedInUser?.role === "ADMIN" && (
        <section className="bookings-section" id="admin-dashboard">
          <p className="section-label">ADMIN PANEL</p>
          <h2>Admin Dashboard</h2>
          <p className="section-description">View all customer bookings.</p>
          <div className="booking-counts">
            <span>Total Bookings: {adminBookings.length}</span>
            <span>
              Confirmed:{" "}
              {adminBookings.filter((b) => b.status === "CONFIRMED").length}
            </span>
            <span>
              Cancelled:{" "}
              {adminBookings.filter((b) => b.status === "CANCELLED").length}
            </span>
            <span>
              Total Revenue: ₹
              {adminBookings
                .filter((b) => b.status === "CONFIRMED")
                .reduce((sum, b) => sum + (Number(b.totalPrice) || 0), 0)}
            </span>
          </div>

          <button
            className="primary-btn"
            onClick={async () => {
              try {
                const response = await fetch(
                  "http://localhost:8080/api/bookings/admin",
                  {
                    headers: {
                      Authorization: `Bearer ${localStorage.getItem("token")}`,
                    },
                  },
                );

                if (!response.ok) {
                  throw new Error(
                    `Failed to load bookings: ${response.status}`,
                  );
                }

                const data = await response.json();
                setAdminBookings(data);
              } catch (error) {
                alert(error.message);
              }
            }}
          >
            View All Bookings
          </button>

          <div className="bookings-grid">
            {adminBookings.map((booking) => (
              <div className="booking-card" key={booking.id}>
                <h3>
                  {booking.car?.brand} {booking.car?.model}
                </h3>
                <p>
                  <strong>Booking ID:</strong> {booking.id}
                </p>
                <p>
                  <strong>Customer:</strong> {booking.customerName}
                </p>
                <p>
                  <strong>Email:</strong> {booking.customerEmail}
                </p>
                <p>
                  <strong>Pickup:</strong> {booking.pickupDate}
                </p>
                <p>
                  <strong>Return:</strong> {booking.returnDate}
                </p>
                <p>
                  <strong>Payment Option:</strong>{" "}
                  {booking.paymentOption === "PAY_NOW"
                    ? "Book Now & Pay Now"
                    : booking.paymentOption === "PAY_LATER"
                      ? "Book Now & Pay Later"
                      : "Not specified"}
                </p>
                <p>
                  <strong>Payment Status:</strong>{" "}
                  {booking.paymentStatus || "PENDING"}
                </p>
                <p>
                  <strong>Total:</strong> ₹{booking.totalPrice}
                </p>
                <p>
                  <strong>Status:</strong> {booking.status}
                  {booking.status === "CONFIRMED" && (
                    <button
                      className="cancel-booking-btn"
                      onClick={async () => {
                        if (
                          !window.confirm(
                            "Are you sure you want to cancel this booking?",
                          )
                        ) {
                          return;
                        }

                        try {
                          const response = await fetch(
                            `http://localhost:8080/api/bookings/admin/${booking.id}/cancel`,
                            {
                              method: "PUT",
                              headers: {
                                Authorization: `Bearer ${localStorage.getItem("token")}`,
                              },
                            },
                          );

                          if (!response.ok) {
                            throw new Error("Failed to cancel booking.");
                          }

                          alert("Booking cancelled successfully.");

                          const updatedResponse = await fetch(
                            "http://localhost:8080/api/bookings/admin",
                            {
                              headers: {
                                Authorization: `Bearer ${localStorage.getItem("token")}`,
                              },
                            },
                          );

                          if (!updatedResponse.ok) {
                            throw new Error(
                              "Booking cancelled, but refresh failed.",
                            );
                          }

                          setAdminBookings(await updatedResponse.json());
                        } catch (error) {
                          alert(error.message);
                        }
                      }}
                    >
                      Cancel Booking
                    </button>
                  )}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      <footer>
        <h3>DriveEase</h3>
        <p>Making every journey memorable.</p>
        <p>© 2026 DriveEase. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;


import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
} from "react";

import { AnimatePresence, motion } from "framer-motion";
import "./App.css";

import Home from "./Home";

import CustomerDashboard from "./dashboards/CustomerDashboard";
import OwnerDashboard from "./dashboards/OwnerDashboard";
import { AdminDashboard } from "./dashboards/AdminDashboard";

import ReserveSlot from "./components/ReserveSlot";
import Payment from "./components/Payment";
import BookingHistory from "./components/BookingHistory";
import StationManagement from "./components/StationManagement";
import SlotManagement from "./components/SlotManagement";
import OTPVerification from "./components/OTPVerification";

import type {
  User,
  Station,
  Booking,
  PaymentMethod,
} from "./types";

// Password show / hide icon
function PasswordIcon({ visible }: { visible: boolean }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {visible ? (
        <>
          <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
          <circle cx="12" cy="12" r="3" />
        </>
      ) : (
        <>
          <path d="m3 3 18 18" />
          <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" />
          <path d="M9.9 5.2A10.5 10.5 0 0 1 12 5c6.5 0 10 7 10 7a13.5 13.5 0 0 1-3 3.8" />
          <path d="M6.2 6.2A15.5 15.5 0 0 0 2 12s3.5 7 10 7a10.5 10.5 0 0 0 4-.8" />
        </>
      )}
    </svg>
  );
}

const API_URL = "http://localhost:5000/api/auth";

type Page =
  | "home"
  | "auth"
  | "otp"
  | "dashboard"
  | "reserve"
  | "payment"
  | "booking-history"
  | "station-management"
  | "slot-management"
  | "feature";

type AuthMode = "login" | "register";

// Sample charging stations
const initialStations: Station[] = [
  {
    id: 1,
    name: "Kathmandu EV Station",
    city: "Kathmandu",
    province: "Bagmati",
    address: "New Baneshwor, Kathmandu",
    price: 15,
    chargingType: "Fast Charging",
    chargerTypes: ["AC Type 2", "CCS2"],
    totalSlots: 6,
    availableSlots: 4,
    status: "active",
    ownerId: 1,
  },
  {
    id: 2,
    name: "Banepa EV Hub",
    city: "Banepa",
    province: "Bagmati",
    address: "Banepa, Kavrepalanchok",
    price: 14,
    chargingType: "Normal Charging",
    chargerTypes: ["AC Type 2", "GB/T"],
    totalSlots: 5,
    availableSlots: 3,
    status: "active",
    ownerId: 2,
  },
  {
    id: 3,
    name: "Pokhara EV Hub",
    city: "Pokhara",
    province: "Gandaki",
    address: "Lakeside, Pokhara",
    price: 14,
    chargingType: "Fast Charging",
    chargerTypes: ["CCS2", "CHAdeMO"],
    totalSlots: 5,
    availableSlots: 3,
    status: "active",
    ownerId: 3,
  },
  {
    id: 4,
    name: "Butwal Charging Point",
    city: "Butwal",
    province: "Lumbini",
    address: "Traffic Chowk, Butwal",
    price: 13,
    chargingType: "Normal Charging",
    chargerTypes: ["AC Type 2", "GB/T"],
    totalSlots: 6,
    availableSlots: 5,
    status: "active",
    ownerId: 4,
  },
  {
    id: 5,
    name: "Bharatpur EV Station",
    city: "Bharatpur",
    province: "Bagmati",
    address: "Bharatpur, Chitwan",
    price: 14,
    chargingType: "Fast Charging",
    chargerTypes: ["AC Type 2", "CCS2"],
    totalSlots: 4,
    availableSlots: 2,
    status: "active",
    ownerId: 5,
  },
  {
    id: 6,
    name: "Biratnagar EV Hub",
    city: "Biratnagar",
    province: "Koshi",
    address: "Main Road, Biratnagar",
    price: 15,
    chargingType: "Normal Charging",
    chargerTypes: ["AC Type 2", "GB/T"],
    totalSlots: 5,
    availableSlots: 3,
    status: "active",
    ownerId: 6,
  },
  {
    id: 7,
    name: "Nepalgunj EV Station",
    city: "Nepalgunj",
    province: "Lumbini",
    address: "Nepalgunj, Banke",
    price: 14,
    chargingType: "Fast Charging",
    chargerTypes: ["CCS2", "AC Type 2"],
    totalSlots: 5,
    availableSlots: 3,
    status: "active",
    ownerId: 7,
  },
  {
    id: 8,
    name: "Dhangadhi EV Hub",
    city: "Dhangadhi",
    province: "Sudurpashchim",
    address: "Dhangadhi, Kailali",
    price: 13,
    chargingType: "Normal Charging",
    chargerTypes: ["GB/T", "AC Type 2"],
    totalSlots: 4,
    availableSlots: 2,
    status: "active",
    ownerId: 8,
  },
  {
    id: 9,
    name: "Janakpur EV Station",
    city: "Janakpur",
    province: "Madhesh",
    address: "Janakpur, Dhanusha",
    price: 14,
    chargingType: "Fast Charging",
    chargerTypes: ["CCS2", "AC Type 2"],
    totalSlots: 5,
    availableSlots: 3,
    status: "active",
    ownerId: 9,
  },
];

function App() {
  // Navigation
  const [page, setPage] = useState<Page>("home");
  const [authMode, setAuthMode] = useState<AuthMode>("login");

  // Main data
  const [user, setUser] = useState<User | null>(null);

  const [stations, setStations] =
    useState<Station[]>(initialStations);

  const [bookings, setBookings] = useState<Booking[]>([]);

  const [selectedBooking, setSelectedBooking] =
    useState<Booking | null>(null);

  const verifyingBookings = useRef(new Set<number>());

  // Authentication fields
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [registerRole, setRegisterRole] =
    useState<"customer" | "owner">("customer");

  // Password visibility
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  // OTP
  const [otpEmail, setOtpEmail] = useState("");

  // Messages and loading
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // Feature page
  const [featureTitle, setFeatureTitle] = useState("");

  // Normalize backend user
  const normalizeUser = (raw: any): User => ({
    id: Number(raw.id ?? raw._id),
    name: raw.name,
    email: raw.email,
    role: raw.role,
    address: raw.address,
  });

  // Restore session
  useEffect(() => {
    const restoreSession = async () => {
      try {
        const response = await fetch(`${API_URL}/me`, {
          method: "GET",
          credentials: "include",
        });

        if (!response.ok) return;

        const result = await response.json();

        if (result.data) {
          setUser(normalizeUser(result.data));
          setPage("dashboard");
        }
      } catch (error) {
        console.error("Session restoration error:", error);
      }
    };

    restoreSession();
  }, []);

  // Login and registration
  const handleAuthSubmit = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();
    setMessage("");

    if (authMode === "register") {
      if (password !== confirmPassword) {
        setMessage("Passwords do not match!");
        return;
      }

      if (!address.trim()) {
        setMessage("Please enter your address.");
        return;
      }

      const passwordRegex =
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[\W]).{8,25}$/;

      if (!passwordRegex.test(password)) {
        setMessage(
          "Password must be 8-25 characters and include uppercase, lowercase, number and special character."
        );
        return;
      }
    }

    setLoading(true);

    try {
      const endpoint =
        authMode === "login" ? "/login" : "/register";

      const body =
        authMode === "login"
          ? {
              email: email.trim(),
              password,
            }
          : {
              name: name.trim(),
              email: email.trim(),
              password,
              confirmPassword,
              role: registerRole,
              address: address.trim(),
            };

      const response = await fetch(`${API_URL}${endpoint}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(body),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "Authentication failed."
        );
      }

      if (authMode === "register") {
        setOtpEmail(email.trim());
        setPassword("");
        setConfirmPassword("");
        setShowPassword(false);
        setShowConfirmPassword(false);
        setPage("otp");
        return;
      }

      if (!result.data) {
        throw new Error("Invalid login response from server.");
      }

      setUser(normalizeUser(result.data));

      setPassword("");
      setConfirmPassword("");
      setShowPassword(false);
      setShowConfirmPassword(false);
      setMessage("");

      setPage("dashboard");
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // Verify OTP
  const handleVerifyOTP = async (otp: string) => {
    if (!/^\d{4}$/.test(otp)) {
      alert("Please enter a valid 4-digit OTP.");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const response = await fetch(
        `${API_URL}/register-otp-verify`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: otpEmail,
            otp,
          }),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "OTP verification failed."
        );
      }

      setAuthMode("login");
      setEmail(otpEmail);
      setPassword("");
      setConfirmPassword("");
      setAddress("");
      setMessage(
        result.message ||
          "Email verified successfully. Please log in."
      );

      setPage("auth");
    } catch (error) {
      alert(
        error instanceof Error
          ? error.message
          : "OTP verification failed."
      );
    } finally {
      setLoading(false);
    }
  };

  // Logout
  const handleLogout = async () => {
    try {
      await fetch(`${API_URL}/logout`, {
        method: "POST",
        credentials: "include",
      });
    } catch (error) {
      console.error("Logout error:", error);
    }

    setUser(null);
    setSelectedBooking(null);
    setBookings([]);
    verifyingBookings.current.clear();
    setPage("home");
    setMessage("");
  };

  // Open login
  const openLogin = () => {
    setAuthMode("login");
    setMessage("");
    setShowPassword(false);
    setShowConfirmPassword(false);
    setPage("auth");
  };

  // Open registration
  const openRegister = () => {
    setAuthMode("register");
    setMessage("");
    setShowPassword(false);
    setShowConfirmPassword(false);
    setPage("auth");
  };

  // Scroll to stations
  const goToStations = () => {
    setPage("home");

    window.setTimeout(() => {
      document
        .getElementById("stations-section")
        ?.scrollIntoView({ behavior: "smooth" });
    }, 150);
  };

  // Reservation
  const openReservation = () => {
    if (!user) {
      setMessage(
        "Please log in before reserving a charging slot."
      );
      openLogin();
      return;
    }

    if (user.role !== "customer") {
      alert("Only customers can reserve charging slots.");
      return;
    }

    setMessage("");
    setPage("reserve");
  };

  // Booking created
  const handleBookingCreated = (booking: Booking) => {
    const totalAmount = Number(booking.totalAmount);

    if (!Number.isFinite(totalAmount) || totalAmount <= 0) {
      alert("Invalid booking amount.");
      return;
    }

    const advanceAmount = Math.round(totalAmount * 0.3);

    const updatedBooking: Booking = {
      ...booking,
      id: Number(booking.id),
      stationId: Number(booking.stationId),
      userId: Number(booking.userId),
      totalAmount,
      advanceAmount,
      remainingAmount: totalAmount - advanceAmount,
      paymentStatus: "unpaid",
    };

    setBookings((previous) => [
      ...previous,
      updatedBooking,
    ]);

    setSelectedBooking(updatedBooking);
    setPage("payment");
  };

  // Payment selection
  const handlePaymentComplete = (
    bookingId: number,
    method: PaymentMethod
  ) => {
    const booking = bookings.find(
      (item) => Number(item.id) === Number(bookingId)
    );

    if (!booking) {
      alert("Booking not found.");
      return;
    }

    if (booking.status === "cancelled") {
      alert("This booking has already been cancelled.");
      return;
    }

    if (booking.paymentStatus === "paid") {
      alert("Payment has already been completed.");
      return;
    }

    const totalAmount = Number(booking.totalAmount);

    if (!Number.isFinite(totalAmount) || totalAmount <= 0) {
      alert("Invalid booking amount.");
      return;
    }

    const advanceAmount = Math.round(totalAmount * 0.3);

    const updatedBooking: Booking = {
      ...booking,
      paymentMethod: method,
      paymentStatus: method === "cash" ? "pending" : "unpaid",
      advanceAmount,
      remainingAmount: totalAmount - advanceAmount,
    };

    setBookings((previous) =>
      previous.map((item) =>
        Number(item.id) === Number(bookingId)
          ? updatedBooking
          : item
      )
    );

    setSelectedBooking((previous) =>
      previous && Number(previous.id) === Number(bookingId)
        ? updatedBooking
        : previous
    );
  };

  // Verify cash payment
  const handleVerifyCashPayment = (bookingId: number) => {
    if (!user || user.role !== "owner") {
      alert("Only the station owner can verify this payment.");
      return;
    }

    if (verifyingBookings.current.has(bookingId)) return;

    const booking = bookings.find(
      (item) => Number(item.id) === Number(bookingId)
    );

    if (!booking) {
      alert("Booking not found.");
      return;
    }

    const station = stations.find(
      (item) => Number(item.id) === Number(booking.stationId)
    );

    if (
      !station ||
      Number(station.ownerId) !== Number(user.id)
    ) {
      alert("You are not authorized to verify this payment.");
      return;
    }

    if (
      booking.paymentMethod !== "cash" ||
      booking.paymentStatus !== "pending" ||
      booking.status === "cancelled" ||
      booking.status === "completed" ||
      booking.status === "confirmed"
    ) {
      alert("This payment cannot be verified.");
      return;
    }

    if (station.availableSlots <= 0) {
      alert("No available slots at this station.");
      return;
    }

    verifyingBookings.current.add(bookingId);

    const updatedBooking: Booking = {
      ...booking,
      paymentStatus: "paid",
      status: "confirmed",
    };

    setBookings((previous) =>
      previous.map((item) =>
        Number(item.id) === Number(bookingId)
          ? updatedBooking
          : item
      )
    );

    setStations((previous) =>
      previous.map((item) =>
        Number(item.id) === Number(booking.stationId)
          ? {
              ...item,
              availableSlots: Math.max(
                0,
                item.availableSlots - 1
              ),
            }
          : item
      )
    );

    setSelectedBooking((previous) =>
      previous && Number(previous.id) === Number(bookingId)
        ? updatedBooking
        : previous
    );

    alert("Cash payment verified successfully!");
  };

  // Cancel booking
  const handleCancelBooking = (bookingId: number) => {
    const booking = bookings.find(
      (item) => Number(item.id) === Number(bookingId)
    );

    if (!booking || booking.status === "cancelled") return;

    if (booking.status === "completed") {
      alert("Completed bookings cannot be cancelled.");
      return;
    }

    const confirmed = window.confirm(
      "Are you sure you want to cancel this booking?"
    );

    if (!confirmed) return;

    const updatedBooking: Booking = {
      ...booking,
      status: "cancelled",
    };

    setBookings((previous) =>
      previous.map((item) =>
        Number(item.id) === Number(bookingId)
          ? updatedBooking
          : item
      )
    );

    setSelectedBooking((previous) =>
      previous && Number(previous.id) === Number(bookingId)
        ? updatedBooking
        : previous
    );

    alert(
      "Booking cancelled. Actual refunds and slot restoration require backend processing."
    );
  };

  // Save station changes
  const handleSaveStations = (updatedStations: Station[]) => {
    setStations(updatedStations);
  };

  // Save slot changes
  const handleSaveSlots = (updatedStations: Station[]) => {
    setStations(updatedStations);
  };

  // Feature navigation
  const openFeature = (title: string) => {
    setFeatureTitle(title);
    setPage("feature");
  };

  // Dashboard by role
  const renderDashboard = () => {
    if (!user) return null;

    if (user.role === "customer") {
      return (
        <CustomerDashboard
          user={user}
          onLogout={handleLogout}
          onFindStations={goToStations}
          onReserve={openReservation}
          onViewReservations={() =>
            setPage("booking-history")
          }
        />
      );
    }

    if (user.role === "owner") {
      return (
        <OwnerDashboard
          user={user}
          bookings={bookings}
          stations={stations}
          onLogout={handleLogout}
          onManageStations={() =>
            setPage("station-management")
          }
          onManageSlots={() =>
            setPage("slot-management")
          }
          onViewBookings={() =>
            openFeature("Customer Bookings")
          }
          onVerifyPayment={handleVerifyCashPayment}
        />
      );
    }

    return (
      <AdminDashboard
        user={user}
        onLogout={handleLogout}
        onManageUsers={() =>
          openFeature("Manage Users")
        }
        onManageStations={() =>
          openFeature("Manage Stations")
        }
        onViewReservations={() =>
          openFeature("All Reservations")
        }
      />
    );
  };

  // Authentication page
  const renderAuth = () => (
    <motion.div
      className="auth-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      <motion.div
        className="auth-card"
        initial={{ opacity: 0, y: 30, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <h2>EV Charge Nepal</h2>

        <div className="auth-tabs">
          <button
            type="button"
            className={authMode === "login" ? "active" : ""}
            onClick={() => {
              setAuthMode("login");
              setMessage("");
              setShowPassword(false);
              setShowConfirmPassword(false);
            }}
          >
            Login
          </button>

          <button
            type="button"
            className={authMode === "register" ? "active" : ""}
            onClick={() => {
              setAuthMode("register");
              setMessage("");
              setShowPassword(false);
              setShowConfirmPassword(false);
            }}
          >
            Register
          </button>
        </div>

        <h3>
          {authMode === "login"
            ? "Welcome Back"
            : "Create Account"}
        </h3>

        <form onSubmit={handleAuthSubmit}>
          {authMode === "register" && (
            <>
              <input
                type="text"
                placeholder="Full Name"
                value={name}
                onChange={(event) =>
                  setName(event.target.value)
                }
                minLength={2}
                maxLength={50}
                required
              />

              <label htmlFor="register-role">
                Register as
              </label>

              <select
                id="register-role"
                value={registerRole}
                onChange={(event) =>
                  setRegisterRole(
                    event.target.value as "customer" | "owner"
                  )
                }
              >
                <option value="customer">Customer</option>
                <option value="owner">Station Owner</option>
              </select>

              <input
                type="text"
                placeholder="Address"
                value={address}
                onChange={(event) =>
                  setAddress(event.target.value)
                }
                required
              />
            </>
          )}

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(event) =>
              setEmail(event.target.value)
            }
            required
          />

          <div className="password-wrapper">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(event) =>
                setPassword(event.target.value)
              }
              required
            />

            <button
              type="button"
              className="password-toggle"
              aria-label={
                showPassword ? "Hide password" : "Show password"
              }
              onClick={() =>
                setShowPassword((previous) => !previous)
              }
            >
              <PasswordIcon visible={showPassword} />
            </button>
          </div>

          {authMode === "register" && (
            <div className="password-wrapper">
              <input
                type={
                  showConfirmPassword ? "text" : "password"
                }
                placeholder="Confirm Password"
                value={confirmPassword}
                onChange={(event) =>
                  setConfirmPassword(event.target.value)
                }
                required
              />

              <button
                type="button"
                className="password-toggle"
                aria-label={
                  showConfirmPassword
                    ? "Hide confirm password"
                    : "Show confirm password"
                }
                onClick={() =>
                  setShowConfirmPassword(
                    (previous) => !previous
                  )
                }
              >
                <PasswordIcon visible={showConfirmPassword} />
              </button>
            </div>
          )}

          {message && (
            <p className="auth-message">{message}</p>
          )}

          <button type="submit" disabled={loading}>
            {loading
              ? "Please wait..."
              : authMode === "login"
                ? "Login"
                : "Create Account"}
          </button>
        </form>

        <button
          type="button"
          className="back-home-button"
          onClick={() => {
            setMessage("");
            setPage("home");
          }}
        >
          Back to Home
        </button>
      </motion.div>
    </motion.div>
  );

  // Find station for payment
  const paymentStation = selectedBooking
    ? stations.find(
        (station) =>
          Number(station.id) ===
          Number(selectedBooking.stationId)
      )
    : undefined;

  // Main application
  return (
    <div className="app">
      <AnimatePresence mode="wait">
        <motion.div
          key={page}
          className="page-transition"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
        >
          {page === "home" && (
            <Home
              onLogin={openLogin}
              onRegister={openRegister}
              onFindStations={goToStations}
              onReserve={openReservation}
            />
          )}

          {page === "auth" && renderAuth()}

          {page === "otp" && (
            <OTPVerification
              email={otpEmail}
              onVerify={handleVerifyOTP}
              onResend={() =>
                alert(
                  "Resend OTP is not available because the backend does not currently have a resend OTP route."
                )
              }
            />
          )}

          {page === "dashboard" && renderDashboard()}

          {page === "reserve" && user && (
            <ReserveSlot
              user={user}
              stations={stations}
              onBack={() => setPage("dashboard")}
              onBookingCreated={handleBookingCreated}
            />
          )}

          {page === "payment" &&
            selectedBooking &&
            paymentStation && (
              <Payment
                booking={selectedBooking}
                station={paymentStation}
                onBack={() =>
                  setPage("booking-history")
                }
                onPaymentComplete={handlePaymentComplete}
              />
            )}

          {page === "payment" &&
            selectedBooking &&
            !paymentStation && (
              <div className="feature-page">
                <h2>Station Not Found</h2>
                <p>
                  The station for this booking could not be found.
                </p>
                <button
                  onClick={() => setPage("booking-history")}
                >
                  View Booking History
                </button>
              </div>
            )}

          {page === "booking-history" && user && (
            <BookingHistory
              bookings={bookings.filter(
                (booking) =>
                  Number(booking.userId) === Number(user.id)
              )}
              stations={stations}
              onBack={() => setPage("dashboard")}
              onCancelBooking={handleCancelBooking}
            />
          )}

          {page === "station-management" && user && (
            <StationManagement
              stations={stations}
              user={user}
              onBack={() => setPage("dashboard")}
              onUpdateStations={handleSaveStations}
            />
          )}

          {page === "slot-management" && user && (
            <SlotManagement
              user={user}
              stations={stations}
              onBack={() => setPage("dashboard")}
              onSaveSlots={handleSaveSlots}
            />
          )}

          {page === "feature" && (
            <div className="feature-page">
              <h2>{featureTitle}</h2>
              <p>
                This section is not connected yet.
                It will be implemented in a later stage.
              </p>
              <button
                onClick={() => setPage("dashboard")}
              >
                Back to Dashboard
              </button>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export default App;

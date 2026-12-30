
import {
  useEffect,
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
import AdminManagement from "./components/AdminManagement";

import type {
  User,
  Station,
  Booking,
  PaymentMethod,
} from "./types";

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
  | "feature"
  | "admin-management";

type AuthMode = "login" | "register";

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

const getProfileStorageKey = (userId: number) =>
  `ev-profile-${userId}`;

function App() {
  const [page, setPage] = useState<Page>("home");
  const [authMode, setAuthMode] = useState<AuthMode>("login");

  const [user, setUser] = useState<User | null>(null);

  const [stations, setStations] =
    useState<Station[]>(initialStations);

  const [bookings, setBookings] = useState<Booking[]>([]);

  const [selectedBooking, setSelectedBooking] =
    useState<Booking | null>(null);

  const verifyingBookings = useRef(new Set<number>());

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [registerRole, setRegisterRole] =
    useState<"customer" | "owner">("customer");

  const [otpEmail, setOtpEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [featureTitle, setFeatureTitle] = useState("");

  const [adminSection, setAdminSection] = useState<
    "users" | "stations" | "reservations"
  >("stations");

  // Restore locally saved profile information.
  const normalizeUser = (raw: any): User => {
    const id = Number(raw.id ?? raw._id);

    let savedProfile: Partial<User> = {};

    try {
      const stored = localStorage.getItem(
        getProfileStorageKey(id)
      );

      if (stored) {
        savedProfile = JSON.parse(stored);
      }
    } catch (error) {
      console.error("Could not read saved profile:", error);
    }

    return {
      id,
      name: savedProfile.name ?? raw.name ?? "",
      email: savedProfile.email ?? raw.email ?? "",
      role: raw.role,
      address: savedProfile.address ?? raw.address ?? "",
      phone: savedProfile.phone ?? raw.phone ?? "",
      profilePhoto:
        savedProfile.profilePhoto ?? raw.profilePhoto ?? "",
    };
  };

  // Update user profile.
  const handleUpdateProfile = (updatedUser: User) => {
    if (!user || Number(updatedUser.id) !== Number(user.id)) {
      alert("You cannot update another user's profile.");
      return;
    }

    if (updatedUser.role !== user.role) {
      alert("You cannot change your account role.");
      return;
    }

    if (!updatedUser.name.trim()) {
      alert("Name cannot be empty.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(updatedUser.email.trim())) {
      alert("Please enter a valid email address.");
      return;
    }

    const profileData = {
      name: updatedUser.name.trim(),
      email: updatedUser.email.trim(),
      address: updatedUser.address?.trim() ?? "",
      phone: updatedUser.phone?.trim() ?? "",
      profilePhoto: updatedUser.profilePhoto ?? "",
    };

    try {
      localStorage.setItem(
        getProfileStorageKey(user.id),
        JSON.stringify(profileData)
      );

      setUser((previous) => {
        if (!previous) return previous;

        return {
          ...previous,
          ...profileData,
          id: previous.id,
          role: previous.role,
        };
      });

      alert("Profile updated successfully!");
    } catch (error) {
      console.error("Profile save error:", error);
      alert(
        "Could not save profile. Please choose a smaller photo."
      );
    }
  };

  // Restore login session.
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

  // Login and registration.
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

  // OTP verification.
  const handleVerifyOTP = async (otp: string) => {
    if (!/^\d{4}$/.test(otp)) {
      alert("Please enter a valid 4-digit OTP.");
      return;
    }

    setLoading(true);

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

  // Logout.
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

  const openLogin = () => {
    setAuthMode("login");
    setMessage("");
    setShowPassword(false);
    setShowConfirmPassword(false);
    setPage("auth");
  };

  const openRegister = () => {
    setAuthMode("register");
    setMessage("");
    setShowPassword(false);
    setShowConfirmPassword(false);
    setPage("auth");
  };

  // Go to charging stations on homepage.
  const goToStations = () => {
    setPage("home");

    window.setTimeout(() => {
      document
        .getElementById("stations-section")
        ?.scrollIntoView({ behavior: "smooth" });
    }, 150);
  };

  // Open reservation page.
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

  // Create booking.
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

  // Payment completion.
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

  // Owner verifies cash payment.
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

  // Cancel booking.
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
      "Booking cancelled. Refund processing requires backend support."
    );
  };

  const handleSaveStations = (updatedStations: Station[]) => {
    setStations(updatedStations);
  };

  const handleSaveSlots = (updatedStations: Station[]) => {
    setStations(updatedStations);
  };

  const openFeature = (title: string) => {
    setFeatureTitle(title);
    setPage("feature");
  };

  // Render dashboard based on account role.
  const renderDashboard = () => {
    if (!user) return null;

    if (user.role === "customer") {
      return (
        <CustomerDashboard
          user={user}
          onUpdateProfile={handleUpdateProfile}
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
          onUpdateProfile={handleUpdateProfile}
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

    if (user.role === "admin") {
      return (
        <AdminDashboard
          user={user}
          onUpdateProfile={handleUpdateProfile}
          onLogout={handleLogout}
          onManageUsers={() => {
            setAdminSection("users");
            setPage("admin-management");
          }}
          onManageStations={() => {
            setAdminSection("stations");
            setPage("admin-management");
          }}
          onViewReservations={() => {
            setAdminSection("reservations");
            setPage("admin-management");
          }}
        />
      );
    }

    return null;
  };

  // Login and registration screen.
  const renderAuth = () => (
    <motion.div
      className="auth-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      <div className="auth-layout">
        <motion.div
          className="auth-showcase"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="auth-showcase-brand">
            <div className="auth-logo">EV</div>
            <span>EV CHARGE NEPAL</span>
          </div>

          <div className="auth-showcase-content">
            <span className="auth-eyebrow">
              SMART EV CHARGING NETWORK
            </span>

            <h1>
              Power Your Journey
              <br />
              <span>Electrically.</span>
            </h1>

            <p>
              Find nearby EV charging stations, check
              available slots and reserve your charging
              experience anywhere in Nepal.
            </p>

            <div className="auth-benefits">
              <div>
                <span className="auth-benefit-icon">01</span>
                <div>
                  <strong>Find Charging Stations</strong>
                  <small>
                    Discover charging locations across Nepal.
                  </small>
                </div>
              </div>

              <div>
                <span className="auth-benefit-icon">02</span>
                <div>
                  <strong>Reserve Your Slot</strong>
                  <small>
                    Plan your charging before arrival.
                  </small>
                </div>
              </div>

              <div>
                <span className="auth-benefit-icon">03</span>
                <div>
                  <strong>Easy Management</strong>
                  <small>
                    Manage bookings and charging stations.
                  </small>
                </div>
              </div>
            </div>
          </div>

          <div className="auth-showcase-footer">
            <span>Driving Nepal Towards a Greener Future.</span>
            <span>© EV Charge Nepal</span>
          </div>
        </motion.div>

        <div className="auth-form-panel">
          <motion.div
            className="auth-form-container"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <button
              type="button"
              className="auth-back-home"
              onClick={() => {
                setMessage("");
                setPage("home");
              }}
            >
              ← Back to Home
            </button>

            <div className="auth-mobile-brand">
              <div className="auth-logo">EV</div>
              <span>EV CHARGE NEPAL</span>
            </div>

            <div className="auth-heading">
              <span className="auth-eyebrow">
                {authMode === "login"
                  ? "WELCOME BACK"
                  : "JOIN OUR NETWORK"}
              </span>

              <h2>
                {authMode === "login"
                  ? "Welcome Back"
                  : "Create Account"}
              </h2>

              <p>
                {authMode === "login"
                  ? "Sign in to continue your EV charging journey."
                  : "Create your account to get started."}
              </p>
            </div>

            <div className="auth-tabs">
              <button
                type="button"
                className={authMode === "login" ? "active" : ""}
                onClick={() => {
                  setAuthMode("login");
                  setMessage("");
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
                }}
              >
                Register
              </button>
            </div>

            <form
              className="auth-form"
              onSubmit={handleAuthSubmit}
            >
              {authMode === "register" && (
                <>
                  <div className="auth-field">
                    <label htmlFor="auth-name">Full Name</label>
                    <input
                      id="auth-name"
                      type="text"
                      placeholder="Enter your full name"
                      value={name}
                      onChange={(event) =>
                        setName(event.target.value)
                      }
                      minLength={2}
                      maxLength={50}
                      autoComplete="name"
                      required
                    />
                  </div>

                  <div className="auth-field">
                    <label htmlFor="register-role">
                      Register As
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
                  </div>

                  <div className="auth-field">
                    <label htmlFor="auth-address">Address</label>
                    <input
                      id="auth-address"
                      type="text"
                      placeholder="Enter your address"
                      value={address}
                      onChange={(event) =>
                        setAddress(event.target.value)
                      }
                      autoComplete="street-address"
                      required
                    />
                  </div>
                </>
              )}

              <div className="auth-field">
                <label htmlFor="auth-email">Email Address</label>
                <input
                  id="auth-email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(event) =>
                    setEmail(event.target.value)
                  }
                  autoComplete="email"
                  required
                />
              </div>

              <div className="auth-field">
                <label htmlFor="auth-password">Password</label>

                <div className="auth-password-box">
                  <input
                    id="auth-password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(event) =>
                      setPassword(event.target.value)
                    }
                    autoComplete={
                      authMode === "login"
                        ? "current-password"
                        : "new-password"
                    }
                    required
                  />

                  <button
                    type="button"
                    className="auth-password-toggle"
                    onClick={() =>
                      setShowPassword((previous) => !previous)
                    }
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              {authMode === "register" && (
                <div className="auth-field">
                  <label htmlFor="auth-confirm-password">
                    Confirm Password
                  </label>

                  <div className="auth-password-box">
                    <input
                      id="auth-confirm-password"
                      type={
                        showConfirmPassword ? "text" : "password"
                      }
                      placeholder="Confirm your password"
                      value={confirmPassword}
                      onChange={(event) =>
                        setConfirmPassword(event.target.value)
                      }
                      autoComplete="new-password"
                      required
                    />

                    <button
                      type="button"
                      className="auth-password-toggle"
                      onClick={() =>
                        setShowConfirmPassword(
                          (previous) => !previous
                        )
                      }
                    >
                      {showConfirmPassword ? "Hide" : "Show"}
                    </button>
                  </div>
                </div>
              )}

              {message && (
                <p className="auth-message" role="alert">
                  {message}
                </p>
              )}

              <button
                type="submit"
                className="auth-submit"
                disabled={loading}
              >
                {loading
                  ? "Please wait..."
                  : authMode === "login"
                    ? "Sign In"
                    : "Create Account"}

                {!loading && <span>→</span>}
              </button>
            </form>

            <div className="auth-security">
              <span>🔒</span>
              Your account information is protected.
            </div>

            <p className="auth-switch">
              {authMode === "login"
                ? "Don't have an account?"
                : "Already have an account?"}

              <button
                type="button"
                onClick={() => {
                  setAuthMode(
                    authMode === "login" ? "register" : "login"
                  );
                  setMessage("");
                }}
              >
                {authMode === "login"
                  ? "Create Account"
                  : "Sign In"}
              </button>
            </p>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );

  const paymentStation = selectedBooking
    ? stations.find(
        (station) =>
          Number(station.id) === Number(selectedBooking.stationId)
      )
    : undefined;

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
                  "Resend OTP requires a resend OTP backend route."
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
                onBack={() => setPage("booking-history")}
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

          {page === "admin-management" &&
            user?.role === "admin" && (
              <AdminManagement
                stations={stations}
                bookings={bookings}
                section={adminSection}
                onBack={() => setPage("dashboard")}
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

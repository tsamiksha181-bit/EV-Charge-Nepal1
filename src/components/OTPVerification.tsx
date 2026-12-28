
import { useState } from "react";
import "./OTPVerification.css";

interface OTPVerificationProps {
  email: string;
  onVerify: (otp: string) => void;
  onResend: () => void;
}

function OTPVerification({
  email,
  onVerify,
  onResend,
}: OTPVerificationProps) {
  const [otp, setOtp] = useState("");

  const handleVerify = () => {
    if (!/^\d{4}$/.test(otp)) {
      alert("Please enter a valid 4-digit OTP.");
      return;
    }

    onVerify(otp);
  };

  return (
    <div className="otp-page">
      <div className="otp-card">
        <div className="otp-icon">✉️</div>

        <h2>Verify Your Email</h2>

        <p>
          Enter the 4-digit verification code sent to:
        </p>

        <strong>{email}</strong>

        <input
          type="text"
          inputMode="numeric"
          maxLength={4}
          placeholder="Enter 4-digit OTP"
          value={otp}
          onChange={(e) =>
            setOtp(e.target.value.replace(/\D/g, ""))
          }
        />

        <button onClick={handleVerify}>
          Verify OTP
        </button>

        <p className="otp-resend">
          Didn't receive the code?
          <button onClick={onResend}>Resend OTP</button>
        </p>
      </div>
    </div>
  );
}

export default OTPVerification;

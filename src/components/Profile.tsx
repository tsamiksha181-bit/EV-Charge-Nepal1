
import { useRef, useState, type ChangeEvent } from "react";
import type { User } from "../types";
import "./Profile.css";

interface Props {
  user: User;
  onUpdate: (updatedUser: User) => void;
}

function Profile({ user, onUpdate }: Props) {
  const fileRef = useRef<HTMLInputElement>(null);

  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [address, setAddress] = useState(user.address ?? "");
  const [phone, setPhone] = useState(user.phone ?? "");
  const [error, setError] = useState("");

  const roleName =
    user.role === "owner"
      ? "Station Owner"
      : user.role === "admin"
        ? "Administrator"
        : "Customer";

  // CHANGE PROFILE PHOTO
  const handlePhoto = (
    event: ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image.");
      event.target.value = "";
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setError("Photo size must be less than 2 MB.");
      event.target.value = "";
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      if (typeof reader.result !== "string") {
        setError("Unable to process the selected photo.");
        return;
      }

      onUpdate({
        ...user,
        profilePhoto: reader.result,
      });

      setError("");
    };

    reader.onerror = () => {
      setError("Unable to read the selected photo.");
    };

    reader.readAsDataURL(file);
    event.target.value = "";
  };

  // REMOVE PROFILE PHOTO
  const handleRemovePhoto = () => {
    onUpdate({
      ...user,
      profilePhoto: undefined,
    });

    setError("");
  };

  // SAVE PROFILE DETAILS
  const handleSave = () => {
    if (!name.trim()) {
      setError("Name is required.");
      return;
    }

    if (!email.trim()) {
      setError("Email is required.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    onUpdate({
      ...user,
      name: name.trim(),
      email: email.trim(),
      address: address.trim(),
      phone: phone.trim(),
    });

    setEditing(false);
    setError("");
  };

  // CANCEL EDITING
  const handleCancel = () => {
    setName(user.name);
    setEmail(user.email);
    setAddress(user.address ?? "");
    setPhone(user.phone ?? "");
    setEditing(false);
    setError("");
  };

  return (
    <section className="profile-card">

      {/* PROFILE HEADER */}
      <div className="profile-header">
        <div>
          <span className="profile-eyebrow">
            ACCOUNT SETTINGS
          </span>

          <h2>My Profile</h2>

          <p>Manage your personal information.</p>
        </div>

        <span className="profile-role">
          {roleName}
        </span>
      </div>

      <div className="profile-main">

        {/* PROFILE PHOTO */}
        <div className="profile-photo-section">

          <div className="profile-avatar">
            {user.profilePhoto ? (
              <img
                src={user.profilePhoto}
                alt="Profile"
              />
            ) : (
              <span>
                {user.name?.charAt(0).toUpperCase() || "U"}
              </span>
            )}
          </div>

          <input
            ref={fileRef}
            type="file"
            accept="image/png,image/jpeg,image/webp"
            hidden
            onChange={handlePhoto}
          />

          <button
            type="button"
            className="profile-photo-button"
            onClick={() => fileRef.current?.click()}
          >
            Change Photo
          </button>

          {user.profilePhoto && (
            <button
              type="button"
              className="profile-remove-button"
              onClick={handleRemovePhoto}
            >
              Remove Photo
            </button>
          )}

          <small>
            JPG, PNG or WebP · Maximum 2 MB
          </small>
        </div>

        {/* PROFILE DETAILS */}
        <div className="profile-details">

          {editing ? (
            <>
              <div className="profile-field">
                <label>Full Name</label>

                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  maxLength={50}
                />
              </div>

              <div className="profile-field">
                <label>Email Address</label>

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="profile-field">
                <label>Phone Number</label>

                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Enter phone number"
                  maxLength={20}
                />
              </div>

              <div className="profile-field">
                <label>Address</label>

                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Enter your address"
                />
              </div>

              <div className="profile-actions">
                <button
                  type="button"
                  onClick={handleSave}
                  className="profile-save"
                >
                  Save Changes
                </button>

                <button
                  type="button"
                  onClick={handleCancel}
                  className="profile-cancel"
                >
                  Cancel
                </button>
              </div>
            </>
          ) : (
            <>
              <div className="profile-info">
                <span>Full Name</span>
                <strong>{user.name}</strong>
              </div>

              <div className="profile-info">
                <span>Email Address</span>
                <strong>{user.email}</strong>
              </div>

              <div className="profile-info">
                <span>Phone Number</span>
                <strong>{user.phone || "Not added"}</strong>
              </div>

              <div className="profile-info">
                <span>Address</span>
                <strong>{user.address || "Not added"}</strong>
              </div>

              <button
                type="button"
                className="profile-edit"
                onClick={() => {
                  setName(user.name);
                  setEmail(user.email);
                  setAddress(user.address ?? "");
                  setPhone(user.phone ?? "");
                  setEditing(true);
                }}
              >
                Edit Profile
              </button>
            </>
          )}

          {error && (
            <p className="profile-error" role="alert">
              {error}
            </p>
          )}

        </div>
      </div>
    </section>
  );
}

export default Profile;

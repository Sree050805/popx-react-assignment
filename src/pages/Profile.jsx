import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Profile() {
  const navigate = useNavigate();

  const [user, setUser] = useState({
    fullName: "Marry Doe",
    email: "Marry@Gmail.Com",
  });

  useEffect(() => {
    const savedUser = localStorage.getItem("popxUser");

    if (!savedUser) {
      navigate("/login");
      return;
    }

    setUser(JSON.parse(savedUser));
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("popxUser");
    navigate("/");
  };

  return (
    <div className="profile-screen">
      <div className="profile-header">
        <span>Account Settings</span>

        <button className="mini-logout" onClick={handleLogout}>
          Logout
        </button>
      </div>

      <div className="profile-card">
        <div className="profile-top">
          <div className="avatar-wrapper">
            <img
              src="https://randomuser.me/api/portraits/women/44.jpg"
              alt="Profile"
              className="avatar"
            />
            <div className="camera-icon">📷</div>
          </div>

          <div>
            <h3>{user.fullName || "Marry Doe"}</h3>
            <p>{user.email || "Marry@Gmail.Com"}</p>
          </div>
        </div>

        <p className="profile-text">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam
          Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat,
          Sed Diam
        </p>
      </div>
    </div>
  );
}

export default Profile;
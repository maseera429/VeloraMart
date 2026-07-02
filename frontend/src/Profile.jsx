import { useState } from "react";
import "./App.css";

function Profile() {

  const defaultImage =
    "https://cdn-icons-png.flaticon.com/512/3135/3135715.png";

  const [editing, setEditing] = useState(false);

  const [name, setName] = useState(
    localStorage.getItem("username") || "Guest"
  );

  const [email, setEmail] = useState(
    localStorage.getItem("email") || "guest@gmail.com"
  );

  const [phone, setPhone] = useState(
    localStorage.getItem("phone") || "+91 9876543210"
  );

  const [city, setCity] = useState(
    localStorage.getItem("city") || "Mumbai"
  );

  const [profileImage, setProfileImage] = useState(
    localStorage.getItem("profileImage") || defaultImage
  );

  const handleImageChange = (e) => {

    const file = e.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onloadend = () => {

      setProfileImage(reader.result);

    };

    reader.readAsDataURL(file);

  };

  const removeProfileImage = () => {

    setProfileImage(defaultImage);

    localStorage.removeItem("profileImage");

  };

  const saveProfile = () => {

    localStorage.setItem("username", name);
    localStorage.setItem("email", email);
    localStorage.setItem("phone", phone);
    localStorage.setItem("city", city);
    localStorage.setItem("profileImage", profileImage);

    alert("Profile Updated Successfully ✅");

    setEditing(false);

  };

  return (

    <div className="profile-page">

      <div className="profile-card">

        <img
          src={profileImage}
          alt="profile"
          className="profile-image"
        />

        {

          editing ?

          <>

            <label className="upload-btn">

              📷 Change Profile Picture

              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                hidden
              />

            </label>

            <br /><br />

            <button
              className="remove-btn"
              onClick={removeProfileImage}
            >
              🗑 Remove Photo
            </button>

            <br /><br />

            <input
              value={name}
              onChange={(e)=>setName(e.target.value)}
            />

            <br /><br />

            <input
              value={email}
              onChange={(e)=>setEmail(e.target.value)}
            />

            <br /><br />

            <input
              value={phone}
              onChange={(e)=>setPhone(e.target.value)}
            />

            <br /><br />

            <input
              value={city}
              onChange={(e)=>setCity(e.target.value)}
            />

            <br /><br />

            <button
              className="btn"
              onClick={saveProfile}
            >
              Save
            </button>

            <button
              className="btn"
              style={{
                marginTop:"10px",
                background:"#ef4444"
              }}
              onClick={()=>setEditing(false)}
            >
              Cancel
            </button>

          </>

          :

          <>

            <h1>{name}</h1>

            <p>{email}</p>

            <div className="profile-info">

              <p>📞 Phone : {phone}</p>

              <p>📍 City : {city}</p>

              <p>🛍 Orders : 5</p>

              <p>❤️ Wishlist : 3</p>

            </div>

            <button
              className="btn"
              onClick={()=>setEditing(true)}
            >
              Edit Profile
            </button>

          </>

        }

      </div>

    </div>

  );

}

export default Profile;
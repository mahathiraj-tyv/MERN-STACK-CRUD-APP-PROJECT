import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import API from "../services/api";

function Profile() {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [editMode, setEditMode] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await API.get("/users/profile", {
          headers: { Authorization: `Bearer ${token}` },
        });

        setName(res.data.name || "");
        setPhone(res.data.phone || "");
        setPreview(
          res.data.profilePic
            ? `http://localhost:5000/uploads/${res.data.profilePic}`
            : "",
        );
      } catch (err) {
        console.log(err);
      }
    };

    fetchProfile();
  }, []);

  const validate = () => {
    if (!name.trim()) {
      toast.error("Name is required");
      return false;
    }

    if (!/^\d{10}$/.test(phone)) {
      toast.error("Phone must be 10 digits");
      return false;
    }

    return true;
  };

  const handleSave = async () => {
    if (!validate()) return;

    try {
      const token = localStorage.getItem("token");

      const formData = new FormData();
      formData.append("name", name);
      formData.append("phone", phone);

      if (image) {
        formData.append("image", image);
      }

      const res = await API.post("/users/profile", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${token}`,
        },
      });

      setPreview(
        res.data.profilePic
          ? `http://localhost:5000/uploads/${res.data.profilePic}`
          : preview,
      );

      setEditMode(false);
      toast.success("Profile saved successfully 🎉");
    } catch (err) {
      console.log(err);
      toast.error("Error saving profile");
    }
  };

  return (
    <div className="container mt-5 d-flex justify-content-center">
      <div className="card p-4 shadow" style={{ width: "400px" }}>
        <h3 className="text-center mb-4">My Profile</h3>

        {!editMode ? (
          <>
            <div className="text-center">
              <img
                src={
                  preview ||
                  "https://cdn-icons-png.flaticon.com/512/149/149071.png"
                }
                alt="profile"
                className="rounded-circle mb-3"
                width="120"
                height="120"
                style={{ objectFit: "cover" }}
              />
            </div>

            <p>
              <strong>Name:</strong> {name || "Not added"}
            </p>
            <p>
              <strong>Phone:</strong> {phone || "Not added"}
            </p>

            <button
              className="btn btn-primary w-100 mt-2"
              onClick={() => setEditMode(true)}
            >
              Edit Profile
            </button>
          </>
        ) : (
          <>
            <div className="text-center">
              <input
                type="file"
                className="form-control"
                onChange={(e) => setImage(e.target.files[0])}
              />

              {(image || preview) && (
                <img
                  src={image ? URL.createObjectURL(image) : preview}
                  className="rounded-circle mt-3"
                  width="120"
                  height="120"
                  style={{ objectFit: "cover" }}
                />
              )}
            </div>

            <input
              className="form-control mt-3"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <input
              className="form-control mt-2"
              placeholder="Phone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />

            <div className="d-flex gap-2 mt-3">
              <button className="btn btn-success w-100" onClick={handleSave}>
                Save
              </button>

              <button
                className="btn btn-secondary w-100"
                onClick={() => setEditMode(false)}
              >
                Cancel
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default Profile;

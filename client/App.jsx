import { useState } from "react";

export default function App() {
  const [profilePhoto, setProfilePhoto] = useState("");
  const [licensePhoto, setLicensePhoto] = useState("");
  const [idPhoto, setIdPhoto] = useState("");

  const uploadImage = async (file, setState) => {
    const formData = new FormData();
    formData.append("image", file);

    const res = await fetch("http://localhost:5000/upload", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();
    setState(data.url);
  };

  const saveAll = async () => {
    await fetch("http://localhost:5000/save", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        profilePhoto,
        licensePhoto,
        idPhoto,
      }),
    });

    alert("Saved!");
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Upload Images</h1>

      <input type="file" onChange={(e) => uploadImage(e.target.files[0], setProfilePhoto)} />
      {profilePhoto && <img src={profilePhoto} width="200" />}

      <input type="file" onChange={(e) => uploadImage(e.target.files[0], setLicensePhoto)} />
      {licensePhoto && <img src={licensePhoto} width="200" />}

      <input type="file" onChange={(e) => uploadImage(e.target.files[0], setIdPhoto)} />
      {idPhoto && <img src={idPhoto} width="200" />}

      <br /><br />
      <button onClick={saveAll}>Save All</button>
    </div>
  );
}

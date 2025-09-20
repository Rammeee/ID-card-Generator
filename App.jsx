import { useState } from "react";
import "./App.css";

function App() {
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [department, setDepartment] = useState("");
  const [year, setYear] = useState("");
  const [photo, setPhoto] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhoto(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="container">
      <h1>ID Card Generator</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Enter Role"
          value={role}
          onChange={(e) => setRole(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Enter Department"
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Enter Year"
          value={year}
          onChange={(e) => setYear(e.target.value)}
          required
        />
        <input type="file" accept="image/*" onChange={handlePhotoChange} />
        <button type="submit">Generate ID</button>
      </form>

      {submitted && (
        <div className="id-card">
          <div className="top-bar">
            <h2>Karpagam Institute of Technology</h2>
            <p>Eechanari, Coimbatore</p>
          </div>
          {photo && <img src={photo} alt="Profile" className="profile-pic" />}
          <h3>{name}</h3>
          <p>Role: {role}</p>
          <p>Department: {department}</p>
          <p>Year: {year}</p>
        </div>
      )}
    </div>
  );
}

export default App;

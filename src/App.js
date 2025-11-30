import React, { useState } from "react";
import "./App.css";

function App() {
  const [formData, setFormData] = useState({
    studentName: "",
    mobile: "",
    email: "",
    fatherName: "",
    motherName: "",
    course: "",
    dob: "",
    gender: "",
    branch: [],
    address: "",
    photo: null,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleCheckbox = (e) => {
    const { value, checked } = e.target;

    let updatedBranches = [...formData.branch];
    if (checked) {
      updatedBranches.push(value);
    } else {
      updatedBranches = updatedBranches.filter((b) => b !== value);
    }

    setFormData({ ...formData, branch: updatedBranches });
  };

  const handlePhoto = (e) => {
    setFormData({
      ...formData,
      photo: e.target.files[0],
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Submitted Data: ", formData);

    alert("Form Submitted Successfully!");

    setFormData({
      studentName: "",
      mobile: "",
      email: "",
      fatherName: "",
      motherName: "",
      course: "",
      dob: "",
      gender: "",
      branch: [],
      address: "",
      photo: null,
    });
  };

  return (
    <div className="container">
      <h1>Student Registration Form</h1>

      <form onSubmit={handleSubmit}>
        <label>Student Name</label>
        <input
          type="text"
          name="studentName"
          value={formData.studentName}
          onChange={handleChange}
          required
        />

        <div className="row">
          <div>
            <label>Mobile No.</label>
            <input
              type="text"
              name="mobile"
              value={formData.mobile}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label>Email Id</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="row">
          <div>
            <label>Father Name</label>
            <input
              type="text"
              name="fatherName"
              value={formData.fatherName}
              onChange={handleChange}
            />
          </div>

          <div>
            <label>Mother Name</label>
            <input
              type="text"
              name="motherName"
              value={formData.motherName}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="row">
          <div>
            <label>Select Course</label>
            <select
              name="course"
              value={formData.course}
              onChange={handleChange}
            >
              <option value="">Select...</option>
              <option value="B.Tech">B.Tech</option>
              <option value="BCA">BCA</option>
              <option value="MBA">MBA</option>
            </select>
          </div>

          <div>
            <label>Date Of Birth</label>
            <input
              type="date"
              name="dob"
              value={formData.dob}
              onChange={handleChange}
            />
          </div>
        </div>

        <label>Gender</label>
        <div className="gender-row">
          <label>
            <input
              type="radio"
              name="gender"
              value="Male"
              checked={formData.gender === "Male"}
              onChange={handleChange}
            />
            Male
          </label>

          <label>
            <input
              type="radio"
              name="gender"
              value="Female"
              checked={formData.gender === "Female"}
              onChange={handleChange}
            />
            Female
          </label>
        </div>

        <label>Student Photo</label>
        <input type="file" accept="image/*" onChange={handlePhoto} />

        <label>Select Branch</label>
        <div className="branch-row">
          {["CSE", "IT", "ECE", "Civil"].map((b) => (
            <label key={b} className="branch-option">
              <input
                type="checkbox"
                value={b}
                checked={formData.branch.includes(b)}
                onChange={handleCheckbox}
              />
              {b}
            </label>
          ))}
        </div>

        <label>Address</label>
        <textarea
          name="address"
          value={formData.address}
          onChange={handleChange}
        ></textarea>

        <button type="submit" className="submit-btn">
          Submit
        </button>
      </form>
    </div>
  );
}

export default App;

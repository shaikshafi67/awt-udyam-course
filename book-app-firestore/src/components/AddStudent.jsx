// ============================================
// AddStudent Component
// A form to add a new student to Firestore
// ============================================

import React, { useState } from "react";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../firebase";

const AddStudent = ({ onStudentAdded }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [course, setCourse] = useState("");

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Basic Validation
    if (!name || !email || !course) {
      alert("Please fill in all fields");
      return;
    }

    try {
      console.log("Attempting to add student to Firestore...");
      
      // Add a new document to "students" collection in Firestore
      const docRef = await addDoc(collection(db, "students"), {
        name: name,
        email: email,
        course: course,
        createdAt: new Date() // Added timestamp for better sorting
      });

      console.log("Document written with ID: ", docRef.id);

      // Clear the form
      setName("");
      setEmail("");
      setCourse("");

      // Tell parent component to refresh the list
      if (onStudentAdded) {
        onStudentAdded();
      }

      alert("Student added successfully! ✅");
    } catch (error) {
      // Log the full error to the console for debugging
      console.error("DETAILED ERROR:", error);
      
      if (error.code === 'permission-denied') {
        alert("Permission Denied: Check your Firebase Rules! ❌");
      } else {
        alert("Error adding student: " + error.message + " ❌");
      }
    }
  };

  return (
    <div className="form-card">
      <h2>➕ Add New Student</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Student Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Course (e.g. BCA, MCA)"
          value={course}
          onChange={(e) => setCourse(e.target.value)}
          required
        />
        <button type="submit" className="btn btn-add">
          Add Student
        </button>
      </form>
    </div>
  );
};

export default AddStudent;
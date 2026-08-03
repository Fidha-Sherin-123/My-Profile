import React, { useState, useEffect } from "react";
import "./addskills.css";
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  updateDoc,
} from "firebase/firestore";
import { db } from "./config/config";
import "./config/form"
import { useNavigate } from "react-router-dom";

function AddSkills() {
  const [skill, setSkill] = useState("");
  const [skills, setSkills] = useState([]);
  const [editId, setEditId] = useState(null);
  const navigate= useNavigate();
  // Fetch Skills
  const fetchSkills = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "Skills"));

      const data = querySnapshot.docs.map((document) => ({
        id: document.id,
        ...document.data(),
      }));

      setSkills(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchSkills();
  }, []);

  // Add or Update Skill
  const handleAdd = async (e) => {
    e.preventDefault();

    if (skill.trim() === "") {
      alert("Please enter a skill");
      return;
    }

    try {
      if (editId) {
        await updateDoc(doc(db, "Skills", editId), {
          skill: skill,
        });

        alert("Skill Updated Successfully");
      } else {
        await addDoc(collection(db, "Skills"), {
          skill: skill,
        });

        alert("Skill Added Successfully");
      }

      setSkill("");
      setEditId(null);
      fetchSkills();
    } catch (error) {
      console.log(error);
    }
  };

  // Edit Skill
  const handleEdit = (item) => {
    setSkill(item.skill);
    setEditId(item.id);
  };

  // Delete Skill
  const handleDelete = async (id) => {
    try {
      await deleteDoc(doc(db, "Skills", id));
      alert("Skill Deleted Successfully");
      fetchSkills();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="addskills-container">
      <h2>Add Skills</h2>

      <form onSubmit={handleAdd}>
        <input
          type="text"
          placeholder="Enter Skill"
          value={skill}
          onChange={(e) => setSkill(e.target.value)}
        />

        <button onClick={() => navigate("/form")}>
          {editId ? "Update Skill" : "Add Skill"}
        </button>

        <button
          type="button"
          onClick={() => alert("Order Button Clicked")}
        >
          Order
        </button>
      </form>

      <h3>Skills List</h3>

      <table className="skills-table">
        <thead>
          <tr>
            <th>No.</th>
            <th>Skill</th>
            <th>Edit</th>
            <th>Delete</th>
          </tr>
        </thead>

        <tbody>
          {skills.length === 0 ? (
            <tr>
              <td colSpan="4">No Skills Added</td>
            </tr>
          ) : (
            skills.map((item, index) => (
              <tr key={item.id}>
                <td>{index + 1}</td>
                <td>{item.skill}</td>

                <td>
                  <button
                    type="button"
                    className="edit-btn"
                    onClick={() => handleEdit(item)}
                  >
                    Edit
                  </button>
                </td>

                <td>
                  <button
                    type="button"
                    className="delete-btn"
                    onClick={() => handleDelete(item.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default AddSkills;
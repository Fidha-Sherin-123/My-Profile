import React, { useState, useEffect } from "react";
import "./Experience.css";
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  updateDoc,
} from "firebase/firestore";
import { db } from "./config/config";
import { getAuth } from "firebase/auth";
export default function Experience() {
  const [company, setCompany] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [YearofExperience, setYearofExperience] = useState("");
  const auth = getAuth();
  const [experiences, setExperiences] = useState([]);
  const [editId, setEditId] = useState(null);

  // Fetch Experiences
  const fetchExperiences = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "Experience"));

      const data = querySnapshot.docs.map((document) => ({
        id: document.id,
        ...document.data(),
      }));

      setExperiences(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchExperiences();
  }, []);

  // Add / Update
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!company || !jobTitle || !YearofExperience) {
      alert("Please fill all fields");
      return;
    }

    try {
      if (editId) {
        await updateDoc(doc(db, "Experience", editId), {
          company,
          jobTitle,
          YearofExperience,
        });

        alert("Experience Updated Successfully");
      } else {
        await addDoc(collection(db, "Experience"), {
          company,
          jobTitle,
          YearofExperience,
        });

        alert("Experience Added Successfully");
      }

      setCompany("");
      setJobTitle("");
      setYearofExperience("");
      setEditId(null);

      fetchExperiences();
    } catch (error) {
      console.log(error);
    }
  };

  // Edit
  const handleEdit = (item) => {
    setCompany(item.company);
    setJobTitle(item.jobTitle);
    setYearofExperience(item.YearofExperience);
    setEditId(item.id);
  };

  // Delete
  const handleDelete = async (id) => {
    try {
      await deleteDoc(doc(db, "Experience", id));
      alert("Experience Deleted Successfully");
      fetchExperiences();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="experience-container">
      <h2>Experience</h2>
{auth.currentUser? (
      <form onSubmit={handleSubmit}>
      
      <div className="input-row">
        
  <input
    type="text"
    placeholder="Company Name"
    value={company}
    onChange={(e) => setCompany(e.target.value)}
  />

  <input
    type="text"
    placeholder="Job Title"
    value={jobTitle}
    onChange={(e) => setJobTitle(e.target.value)}
  />
</div>
        <textarea
          type="text"
          placeholder="Year of Experience"
          value={YearofExperience}
          onChange={(e) => setYearofExperience(e.target.value)}
        />
         
        <button type="submit">
          
          {editId ? "Update Experience" : "Add Experience"}
        </button>
       
      </form>
        ) : null}
      <h3>Experience List</h3>

      <table className="experience-table">
        <thead>
          <tr>
            <th>No.</th>
            <th>Company</th>
            <th>Job Title</th>
            <th>Years of Experience</th>
            <th>Edit</th>
            <th>Delete</th>
          </tr>
        </thead>

        <tbody>
          {experiences.length === 0 ? (
            <tr>
              <td colSpan="6">No Experience Added</td>
            </tr>
          ) : (
            experiences.map((item, index) => (
              <tr key={item.id}>
                <td>{index + 1}</td>
                <td>{item.company}</td>
                <td>{item.jobTitle}</td>
                <td>{item.YearofExperience}</td>

                <td>
                   {auth.currentUser? (
                  <button
                    type="button"
                    className="edit-btn"
                    onClick={() => handleEdit(item)}
                  >
                    Edit
                  </button>
                  ) : null}
                </td>

                <td>
                   {auth.currentUser? (
                  <button
                    type="button"
                    className="delete-btn"
                    onClick={() => handleDelete(item.id)}
                  >
                    Delete
                   
                  </button>
                   ) : null}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
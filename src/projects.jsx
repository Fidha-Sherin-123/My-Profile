import React, { useState, useEffect } from "react";
import "./projects.css";

import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  updateDoc,
} from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { db } from "./config/config";

export default function Projects() {
  const auth = getAuth();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const [projects, setProjects] = useState([]);
  const [editId, setEditId] = useState(null);

  // Fetch Projects
  const fetchProjects = async () => {
    try {
      const querySnapshot = await getDocs(
        collection(db, "Projects")
      );

      const data = querySnapshot.docs.map((document) => ({
        id: document.id,
        ...document.data(),
      }));

      setProjects(data);
    } catch (error) {
      console.log(error);
    }
  };

  // Fetch when page loads
  useEffect(() => {
    fetchProjects();
  }, []);

  // Add / Update Project
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title || !description) {
      alert("Please fill all fields");
      return;
    }

    try {
      // Update Project
      if (editId) {
        await updateDoc(doc(db, "Projects", editId), {
          title: title,
          description: description,
        });

        alert("Project Updated Successfully");
      } 
      // Add Project
      else {
        await addDoc(collection(db, "Projects"), {
          title: title,
          description: description,
        });

        alert("Project Added Successfully");
      }

      // Clear form
      setTitle("");
      setDescription("");
      setEditId(null);

      // Refresh list
      fetchProjects();

    } catch (error) {
      console.log(error);
    }
  };

  // Edit Project
  const handleEdit = (item) => {
    setTitle(item.title);
    setDescription(item.description);
    setEditId(item.id);
  };

  // Delete Project
  const handleDelete = async (id) => {
    try {
      await deleteDoc(doc(db, "Projects", id));

      alert("Project Deleted Successfully");

      fetchProjects();

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="projects-container">

      <h2>Projects</h2>

      {/* Add / Update Form */}
      {auth.currentUser? (
      <form onSubmit={handleSubmit}>
      
        <input
          type="text"
          placeholder="Project Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Project Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        
        <button type="submit">
          {editId ? "Update Project" : "Add Project"}
        </button>
        
      </form>
      ) : null}
      <h3>Project List</h3>

      {/* Project List */}
      {projects.length === 0 ? (
        <p>No Projects Added</p>
      ) : (
        projects.map((item) => (
          <div className="project" key={item.id}>

            <h3>{item.title}</h3>

            <p>{item.description}</p>

            <div className="project-buttons">

              {/* Edit Button */}
              {auth.currentUser? (
              <button
                type="button"
                className="edit-btn"
                onClick={() => handleEdit(item)}
              >
                Edit
              </button>
              ) : null}

              {/* Delete Button */}
              {auth.currentUser? (
              <button
                type="button"
                className="delete-btn"
                onClick={() => handleDelete(item.id)}
              >
                Delete
              </button>
              ) : null}

            </div>

          </div>
        ))
      )}

    </div>
  );
}
import React, { useState, useEffect } from "react";
import "./About.css";

import {
  collection,
  addDoc,
  getDocs,
  doc,
  updateDoc,
} from "firebase/firestore";

import { db } from "./config/config";
import { getAuth } from "firebase/auth";

export default function About() {
  const auth = getAuth();
  const [about, setAbout] = useState(
    "Passionate about Web Development, Artificial Intelligence, Machine Learning and Data Analytics. I love creating beautiful and responsive websites."
  );

  const [aboutId, setAboutId] = useState(null);
  const [editing, setEditing] = useState(false);

  // Fetch About data
  const fetchAbout = async () => {
    try {
      const querySnapshot = await getDocs(
        collection(db, "About")
      );

      if (!querySnapshot.empty) {
        const document = querySnapshot.docs[0];

        setAboutId(document.id);
        setAbout(document.data().about);
      }
    } catch (error) {
      console.log(error);
    }
  };

  // Fetch when page loads
  useEffect(() => {
    fetchAbout();
  }, []);

  // Save / Update About
  const handleSave = async () => {
    if (about.trim() === "") {
      alert("Please enter About information");
      return;
    }

    try {
      if (aboutId) {
        // Update existing About document
        await updateDoc(doc(db, "About", aboutId), {
          about: about,
        });

        alert("About Updated Successfully");
      } else {
        // Add About document for the first time
        const documentRef = await addDoc(
          collection(db, "About"),
          {
            about: about,
          }
        );

        setAboutId(documentRef.id);

        alert("About Added Successfully");
      }

      setEditing(false);
      fetchAbout();

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="about-container">

      <div className="about-box">

        <h2>About Me</h2>

        {editing ? (
          <>
            <textarea
              className="about-textarea"
              value={about}
              onChange={(e) => setAbout(e.target.value)}
            />

            <button
              type="button"
              className="save-btn"
              onClick={handleSave}
            >
              Save
            </button>
          </>
        ) : (
          <>
            <p>{about}</p>
           {auth.currentUser? (
              <button
                type="button"
                className="edit-btn"
                onClick={() => setEditing(true)}
              >
                Edit
              </button>
            ) : null}
          </>

        )}

      </div>

    </div>
  );
}
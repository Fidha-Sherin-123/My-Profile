import React, { useState, useEffect } from "react";
import "./contact.css";

import {
  collection,
  addDoc,
  getDocs,
  serverTimestamp,
} from "firebase/firestore";

import { db } from "./config/config";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [messages, setMessage] = useState("");

  const getData = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "messages"));

      querySnapshot.forEach((doc) => {
        console.log("Document ID:", doc.id);
        console.log("Data:", doc.data());
      });
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await addDoc(collection(db, "messages"), {
        name: name,
        email: email,
        messages: messages,
        date: new Date(),
        time: serverTimestamp(),
      });

      alert("Message Sent Successfully!");

      setName("");
      setEmail("");
      setMessage("");

      getData();
    } catch (err) {
      console.error(err);
      alert("Something went wrong!");
    }
  };

  return (
    <div className="contact-container">
      <div className="contact-box">
        <h2>Contact Me</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Enter Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <input
            type="email"
            placeholder="Enter Your Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <textarea
            placeholder="Enter Your Message"
            value={messages}
            onChange={(e) => setMessage(e.target.value)}
            required
          />

          <button type="submit">Send</button>
        </form>
      </div>
    </div>
  );
}
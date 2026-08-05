import React, { useEffect, useState } from "react";
import { collection, getDocs, limit, orderBy, query } from "firebase/firestore";
import { db } from "./config/config";
import "./table.css";

export default function Table() {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const ref = collection(db,"messages")
        const q =query (ref,orderBy("date","asc"))
       

        const querySnapshot = await getDocs(q);

        const data = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        setMessages(data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="table-background">
    <div style={{ padding: "30px" }}>
      <h2 style={{ textAlign: "center" }}>messages</h2>

      <table
        border="1"
        cellPadding="10"
        style={{
          width: "100%",
          borderCollapse: "collapse",
          textAlign: "center",
        }}
      >
        <thead>
          <tr>
            <th>SI NO:</th>
            <th>Name</th>
            <th>Email</th>
            <th>Message</th>
            <th>Date</th>
            <th>Time</th>
          </tr>
        </thead>

        <tbody>
          {messages.map((item,index,time) => (
            <tr key={item.id}>
              <td>{index+1}</td>
              
              <td>{item.name}</td>
              <td>{item.email}</td>
              <td>{item.messages}</td>
              <td>
                {item.date
                  ? item.date.toDate().toLocaleDateString()
                  : "No Date"}
              </td>
              <td>{time.time
                 ? time.time.toTime().toLocaleTimeString()
                 :"NO Time"}
                </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    </div>
  );
}
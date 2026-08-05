import React, { useEffect, useState } from "react";
import photo from "./profile.jpg.jpg";
import { useNavigate } from "react-router-dom";
import "./Home.css";


import { getAuth, onAuthStateChanged, signOut } from "firebase/auth";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { doc, updateDoc, getDoc,  } from "firebase/firestore";
import { storage, db } from "./config/config";

function Home() {
  const [isauthenticated, setisAuthenticated] = useState(false);
  const [profileImage, setProfileImage] = useState(photo);

  const auth = getAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setisAuthenticated(!!user);

      if (user) {
        console.log(user.uid);
      }
    });

    return () => unsubscribe();
  }, [auth]);
  const fetchProfileImage = async () => {
    try {
      const user = auth.currentUser;
      const docRef = doc(db, "profile", user.uid);
      const docSnap = await getDoc(docRef);


      if (docSnap.exists()) {
        setProfileImage(docSnap.data().profileImage);
      }
    } catch (error) {
      console.error("Error fetching profile image:", error);
    }
  };

  // Upload Profile Image
  const uploadProfileImage = async (file) => {
    try {
      const user = auth.currentUser;

      if (!user) {
        alert("Please login first");
        return;
      }

      const uid = user.uid;

      // Upload Image
      const storageRef = ref(storage, `profile_images/${uid}`);

      await uploadBytes(storageRef, file);

      // Get Image URL
      const imageUrl = await getDownloadURL(storageRef);

      // Save URL in Firestore
      await updateDoc(doc(db, "profile", uid), {
        profileImage: imageUrl,
      });

      // Display uploaded image immediately
      setProfileImage(imageUrl);

      alert("Profile Image Updated Successfully");
    } catch (error) {
      console.log(error);
      alert(error.message);
    }
  };

  // Logout
  const handleLogout = () => {
    signOut(auth)
      .then(() => {
        navigate("/login");
      })
      .catch((error) => {
        console.log(error);
      });
  };

  return (
    <div className="App">
      <nav>
        <h2>MY PORTFOLIO</h2>

        <ul>
          <li>Home</li>
          <li onClick={() => navigate("/about")}>About</li>
          <li onClick={() => navigate("/Skills")}>Skills</li>
          <li onClick={() => navigate("/Experience")}>Experience</li>
          <li onClick={() => navigate("/projects")}>Projects</li>
          <li onClick={() => navigate("/contact")}>Contact</li>

          {isauthenticated && (
            <>
              <li onClick={() => navigate("/table")}>Messages</li>
              <li onClick={() => navigate("/addskills")}>Add Skills</li>
            </>
          )}

          {isauthenticated ? (
            <li onClick={handleLogout}>Logout</li>
          ) : (
            <li onClick={() => navigate("/login")}>Login</li>
          )}
        </ul>
      </nav>

      {/* Hero Section */}

      <section className="hero">
        <div className="hero-image">
          <img src={profileImage} alt="Profile" />

          {isauthenticated && (
            <>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const file = e.target.files[0];

                  if (file) {
                    uploadProfileImage(file);
                  }
                }}
              />
            </>
          )}
        </div>

        <div className="hero-text">
          <h1>Hello, I'm</h1>
          <h1>Fidha Sherin</h1>
          <h3>BCA Student</h3>

          <p>
            Passionate about Web Development, Artificial Intelligence,
            Machine Learning and Data Analytics. I love creating beautiful
            and responsive websites.
          </p>

          <button>Download Resume</button>
        </div>
      </section>

      {/* About */}

      <section className="">
        <h2>About Me</h2>

        <div className="about-card">
          <div className="about-box">
          <p>
            I am currently pursuing BCA and interested in Web Development,
            Artificial Intelligence, Machine Learning and Data Analytics.
            <br />
            I enjoy learning new technologies and building creative projects.
          </p>

          <p>
            <b>Email:</b> fidhasherinca17@email.com
          </p>

          <p>
            <b>Location:</b> Sulthan Bathery, Wayanad, Kerala, India
          </p>
        </div>
        </div>
      </section>

      {/* Skills */}

      <section className="">
        <h2>Skills</h2>

        <div className="skills">
          <div>HTML</div>
          <div>CSS</div>
          <div>JavaScript</div>
          <div>React</div>
          <div>Python</div>
          <div>MySQL</div>
          <div>Machine Learning</div>
          <div>Artificial Intelligence</div>
          <div>Data Analytics</div>
        </div>
      </section>

      {/* Experience */}

      <section className="">
        <h2>Experience</h2>

        <div className="experience-card">
          <h3>Data Analytics Intern</h3>

          <p className="company">Acadeno Technologies</p>

          <p>
            Worked on Python, Machine Learning, Data Analytics and Real-time
            Projects.
          </p>
        </div>
      </section>

      {/* Projects */}

      <section className="">
        <h2>Projects</h2>

        <div className="project">
          <h3>Voting System</h3>

          <p>
            Developed an online voting system using Python, Flask, HTML, CSS,
            JavaScript and SQLite.
          </p>
        </div>

        <div className="project">
          <h3>Product Recommendation System</h3>

          <p>
            Machine Learning project to recommend products based on user
            preferences.
          </p>
        </div>
      </section>

      {/* Contact */}

      <section className="">
        <h2>Contact Me</h2>

        <input type="text" placeholder="Your Name" />

        <input type="email" placeholder="Your Email" />

        <textarea rows="5" placeholder="Your Message"></textarea>

        <button>Send Message</button>
      </section>

      <footer>© 2026 Fidha Sherin | All Rights Reserved</footer>
    </div>
  );
}

export default Home;
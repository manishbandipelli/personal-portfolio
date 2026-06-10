import './App.css';

function App() {
  return (
    <div>
      <nav>
        <h2>My Portfolio</h2>
      </nav>

      <section>
        <img
    src="/profile.jpg"
    alt="Profile"
    width="180"
  />
        <h1>Manish Bandipelli</h1>
        <h3>Data Analyst & ML Enthusiast</h3>

        <h2>About Me</h2>
        <p>
          I am a B.Tech student passionate about Data Analytics,
          Machine Learning and Web Development.
        </p>

        <h2>Skills</h2>

<div className="skills-container">
  <div className="skill-card">Python</div>
  <div className="skill-card">SQL</div>
  <div className="skill-card">Power BI</div>
  <div className="skill-card">Excel</div>
  <div className="skill-card">HTML</div>
  <div className="skill-card">CSS</div>
  <div className="skill-card">JavaScript</div>
  <div className="skill-card">React</div>
</div>

        <h2>Projects</h2>
        <ul>
          <h2>Projects</h2>

<div className="project-card">
  <h3>Early Disease Prediction System</h3>
  <p>
    Machine Learning project that predicts diseases
    using patient symptoms and medical data.
  </p>
</div>

<div className="project-card">
  <h3>Portfolio Website</h3>
  <p>
    Full-stack personal portfolio built using React.
  </p>
</div>

<div className="project-card">
  <h3>Student Management System</h3>
  <p>
    Web application to manage student records,
    attendance and academic details.
  </p>
</div>
        </ul>

        <h2>Contact</h2>
        <p>Email: yourmail@gmail.com</p>
          <h2>Connect With Me</h2>

<p>
  GitHub:
  <a href="https://github.com/YOUR_USERNAME">
    Visit GitHub
  </a>
</p>

<p>
  LinkedIn:
  <a href="https://linkedin.com/in/YOUR_PROFILE">
    Visit LinkedIn
  </a>
</p>
      </section>
      <h2>Send Me a Message</h2>

<form>
  <input
    type="text"
    placeholder="Your Name"
  />

  <br /><br />

  <input
    type="email"
    placeholder="Your Email"
  />

  <br /><br />

  <textarea
    placeholder="Your Message"
    rows="5"
  ></textarea>

  <br /><br />

  <button type="submit">
    Send Message
  </button>
</form>
<footer>
  <p>© 2026 Manish Bandipelli. All Rights Reserved.</p>
</footer>
    </div>
 );
}

export default App;

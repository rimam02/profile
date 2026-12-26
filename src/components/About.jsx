function About() {
  return (
    <section className="about-section" id="about">
      <h1 className="about-bg-text">ABOUT</h1>

      <div className="about-left">
        <p className="section-tag">Who I Am</p>
        <h2>About Me</h2>

        <p className="about-intro">
          Computer Science undergraduate and full-stack developer with academic project experience in responsive web applications, REST APIs, authentication and SQL/NoSQL databases.
        </p>

        <p className="about-intro">
          Additional experience in machine learning, prompt engineering and algorithm benchmarking.
        </p>

        <div className="about-stats">
          <div>
            <h3>5</h3>
            <p>Featured projects</p>
          </div>

          <div>
            <h3>8.7</h3>
            <p>CGPA</p>
          </div>

          <div>
            <h3>III</h3>
            <p>Semester</p>
          </div>
        </div>
      </div>

      <div className="about-cards">
        <div className="about-card purple-card">
          <div className="about-icon">🎓</div>
          <h3>Student</h3>
          <p>
            B.Tech CSE student who is curious to learn new technologies and grow
            in the field of web development.
          </p>
        </div>

        <div className="about-card orange-card">
          <div className="about-icon">💻</div>
          <h3>Software Development</h3>
          <p>
            I build web applications and academic prototypes using React, Node.js, Python and SQL.
          </p>
        </div>

        <div className="about-card blue-card">
          <div className="about-icon">🎨</div>
          <h3>Creative Learner</h3>
          <p>
            Apart from coding, I enjoy dancing, swimming and chess.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;
import profile from "../assets/profile.jpg";


function Hero() {
  return (
    <section className="cover-hero" id="home">
     
      <div className="cover-left">


  <h1>
  Hello, I’m <span>Rima</span>
  <br />
  Full-Stack Developer | AI & ML | CSE Undergraduate
</h1>

  <p>
    Computer Science undergraduate building responsive web applications, REST APIs and AI/ML projects.
  </p>


<div className="social-links">
  <a href="https://www.linkedin.com/in/rima-maji-716729385" target="_blank" rel="noreferrer" title="LinkedIn">
    <i className="bi bi-linkedin"></i>
  </a>

  <a href="https://github.com/rimam02" target="_blank" rel="noreferrer" title="GitHub">
    <i className="bi bi-github"></i>
  </a>

  <a href="mailto:majirima75@gmail.com" title="Gmail">
    <i className="bi bi-envelope-fill"></i>
  </a>
</div>



</div>

      <div className="project-collage frame-collage">
        <div className="shot frame-shot top-left">
          <div className="hero-skill-tile"><i className="bi bi-code-slash" aria-hidden="true"/><span>Full-Stack</span></div>
        </div>

        <div className="shot frame-shot top-right">
          <div className="hero-skill-tile"><i className="bi bi-server" aria-hidden="true"/><span>REST APIs</span></div>
        </div>

        <div className="profile-showcase center-profile">
          <img src={profile} alt="Rima Maji" />
          <div>
            <h3>Rima Maji</h3>
            <p>Full-Stack Developer | AI & ML | CSE Undergraduate</p>
          </div>
        </div>

        <div className="shot frame-shot bottom-left">
          <div className="hero-skill-tile"><i className="bi bi-cpu" aria-hidden="true"/><span>AI & ML</span></div>
        </div>

        <div className="shot frame-shot bottom-right">
          <div className="hero-skill-tile"><i className="bi bi-diagram-3" aria-hidden="true"/><span>Algorithms</span></div>
        </div>

      </div>
    </section>
  );
}

export default Hero;
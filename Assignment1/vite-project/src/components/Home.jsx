import { useNavigate } from "react-router-dom";
import profile from "../assets/profile.jpg";

function Home() {
  const navigate = useNavigate();

  return (
    <section className="home">
      <div className="home-text">
        <h1>
          I'm Namrata Gole,<br />
          <span>Data Analyst.</span>
        </h1>

        <p className="edu">
          <p>B.Sc. Information Technology (Final Year)</p>
           <p>SIES College, Mumbai</p>
            <p> Aspiring Data Analyst | MIS & Dashboards</p>
        </p>

        <div className="home-btns">
          <button
            className="primary-btn"
            onClick={() => navigate("/portfolio")}
          >
            Discover My Work
          </button>

          <a
  href="/Namrata_Gole_Resume.pdf"
  target="_blank"
  className="outline-btn"
>
  View Resume
</a>

        </div>
      </div>

      <div className="home-img">
        <img src={profile} alt="Profile" />
      </div>
    </section>
  );
}

export default Home;

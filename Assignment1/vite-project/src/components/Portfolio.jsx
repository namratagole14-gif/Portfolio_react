import React from "react";


function Portfolio() {
  return (
    <section className="portfolio-page">

      {/* TOP IMAGE ONLY */}
      <div className="hero-section">

  {/* LEFT SIDE IMAGE */}
  <div className="hero-left">
    <img
      src="https://images.unsplash.com/photo-1551288049-bebda4e38f71"
      alt="Data Analytics Dashboard"
      className="hero-image"
    />
  </div>

  {/* RIGHT SIDE CONTENT */}
  <div className="hero-right">
    <h1>Excel & Data Analytics Projects</h1>
    <p>
      Developed an interactive MIS dashboard to monitor financial performance, loan portfolio analysis, KPI tracking, and inventory management. The dashboard provides clear visual reports and insights to support better business decision-making and branch performance monitoring.
    </p>

    <ul>
      <li>✔ Monitoring key financial metrics and NPA levels</li>
      <li>✔ Analyzing loan performance and portfolio data</li>
      <li>✔ Preparing inventory and stock management reports</li>
      <li>✔ Tracking and comparing branch performance</li>
  
    </ul>
  </div>

</div>


      {/* WHAT I DO */}
      <div className="services-section">
        <h2>What I Do</h2>

        <div className="services-grid">

          <a
            href="/Finance_dashboard1.xlsx"
            target="_blank"
            className="service-card"
          >
            <h3>📊 Finance MIS Dashboard</h3>
            <p>Finance MIS Dashboard to monitor KPIs, NPA, P&L, loan disbursements, and branch performance</p>
          
          </a>

          <a
            href="/inventory_micros.xlsm"
            target="_blank"
            className="service-card"
          >
            <h3>📦 Inventory Stock Analysis</h3>
            <p>Developed an Inventory Stock Analysis system using Microsoft tools to track sales, purchases, stock levels, and interlinked pages for seamless operations.</p>
            
          </a>

          <a
            href="/Finance_dashboard2.xlsx"
            target="_blank"
            className="service-card"
          >
            <h3>📈 NBFC Loan Portfolio Dashboard</h3>
            <p>NBFC Loan Dashboard tracking loan amounts, outstanding balances, and NPA by branch, month, and type.</p>
            
          </a>

        </div>
      </div>

    </section>
  );
}

export default Portfolio;

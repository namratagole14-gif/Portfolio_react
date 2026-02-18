import React from "react";
function Skills() {

  const skills = [
    { name: "Excel", emoji: "📊", percent: 95 },
    { name: "Power BI", emoji: "📈", percent: 70 },
    { name: "SQL", emoji: "🗄", percent: 88 },
    { name: "Python", emoji: "🐍", percent: 85 },
    { name: "Data Viz", emoji: "📉", percent: 92 },
    { name: "Data Cleaning", emoji: "📑", percent: 87 },
    { name: "communication", emoji: "🗣", percent: 60 },
    { name: "Problem Solving", emoji: "🔍", percent: 65 },
    { name: "Time Managment", emoji: "⏳", percent: 80 },
    { name: "Team Work", emoji: "🤝", percent: 84 },
  ];

  return (
    <section className="skills-section">
      <h1 className="main-title">My Skills</h1>

      <div className="hex-container">
        {skills.map((skill, index) => (
          <div
            className="hex-card"
            key={index}
            style={{ "--percent": skill.percent + "%" }}
          >
            <div className="hex-inner">
              <div className="emoji">{skill.emoji}</div>
              <div className="percent">{skill.percent}%</div>
              <h3>{skill.name}</h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;

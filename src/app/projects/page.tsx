export default function ProjectsPage() {
  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "3rem 2rem",
        backgroundColor: "#FFFBEA", // very light yellow
        fontFamily: "sans-serif",
      }}
    >
      {/* Heading */}
      <h1
        style={{
          textAlign: "center",
          fontSize: "2.5rem",
          marginBottom: "1rem",
          color: "#222",
        }}
      >
        My Projects
      </h1>

      <p
        style={{
          textAlign: "center",
          maxWidth: "700px",
          margin: "0 auto 3rem",
          color: "#555",
          lineHeight: "1.6",
        }}
      >
        Here are some of the projects I have built while learning and practicing
        modern web development and automation.
      </p>

      {/* Projects Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "2rem",
          maxWidth: "1100px",
          margin: "0 auto",
        }}
      >
        {/* Project Card 1 */}
        <div style={cardStyle}>
          <h3 style={titleStyle}>Portfolio Website</h3>
          <p style={descStyle}>
            Personal portfolio built with Next.js showcasing my skills,
            projects, and contact details.
          </p>
          <span style={tagStyle}>Next.js</span>
        </div>

        {/* Project Card 2 */}
        <div style={cardStyle}>
          <h3 style={titleStyle}>Automation Workflow</h3>
          <p style={descStyle}>
            n8n automation workflow for form submissions and Google Sheets
            integration.
          </p>
          <span style={tagStyle}>n8n</span>
        </div>

        {/* Project Card 3 */}
        <div style={cardStyle}>
          <h3 style={titleStyle}>AI Practice App</h3>
          <p style={descStyle}>
            A small AI-based app to practice problem solving and logic building.
          </p>
          <span style={tagStyle}>AI / Logic</span>
        </div>
      </div>
    </div>
  );
}

/* ---------- Styles ---------- */

const cardStyle = {
  backgroundColor: "#ffffff",
  padding: "1.8rem",
  borderRadius: "12px",
  boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
};

const titleStyle = {
  fontSize: "1.4rem",
  marginBottom: "0.8rem",
  color: "#222",
};

const descStyle = {
  fontSize: "0.95rem",
  color: "#555",
  lineHeight: "1.6",
  marginBottom: "1rem",
};

const tagStyle = {
  display: "inline-block",
  backgroundColor: "#FFF1B8",
  color: "#7A5C00",
  padding: "0.3rem 0.7rem",
  borderRadius: "20px",
  fontSize: "0.8rem",
};

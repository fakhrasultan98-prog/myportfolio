"use client";

import { FaGithub, FaLinkedin, FaFacebook, FaGlobe } from "react-icons/fa";

export default function Footer() {
  return (
    <footer
      style={{
        marginTop: "4rem",
        padding: "2rem",
        backgroundColor: "#111",
        color: "#fff",
        textAlign: "center",
      }}
    >
      <p style={{ marginBottom: "1rem" }}>
        © {new Date().getFullYear()} Fakhira Sultan
      </p>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "1.5rem",
          fontSize: "1.8rem",
        }}
      >
        {/* GitHub */}
        <a
          href="https://github.com/fakhrasultan98-prog"
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: "white" }}
        >
          <FaGithub />
        </a>

        {/* Vercel */}
        <a
          href="https://vercel.com/fakhra-sultans-projects"
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: "white" }}
        >
          <FaGlobe />
        </a>

        {/* LinkedIn */}
        <a
          href="https://www.linkedin.com/in/Fakhira Sultan"
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: "white" }}
        >
          <FaLinkedin />
        </a>

        {/* Facebook */}
        <a
          href="https://www.facebook.com/Fakhira Sultan"
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: "white" }}
        >
          <FaFacebook />
        </a>
      </div>
    </footer>
  );
}

"use client";

import { ExternalLink } from "lucide-react";

const certificates = [
  {
    title: "Full Stack Web Development",
    issuer: "Udemy",
    date: "2024",
    image: "/certs/cert1.png",
    link: "#",
  },
  {
    title: "React - The Complete Guide",
    issuer: "Coursera",
    date: "2024",
    image: "/certs/cert2.png",
    link: "#",
  },
  {
    title: "JavaScript Algorithms and Data Structures",
    issuer: "freeCodeCamp",
    date: "2023",
    image: "/certs/cert3.png",
    link: "#",
  },
];

export default function Certificates() {
  return (
    <section
      id="certificates"
      style={{
        maxWidth: "1280px",
        marginLeft: "auto",
        marginRight: "auto",
        padding: "5rem 1.5rem",
      }}
    >
      <h2
        className="font-bold"
        style={{ fontSize: "2.25rem", color: "#ffffff", marginBottom: "2.5rem" }}
      >
        Certificates
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "1.5rem",
        }}
      >
        {certificates.map((cert, i) => (
          <a
            key={i}
            href={cert.link}
            target="_blank"
            rel="noopener noreferrer"
            className="group transition-transform"
            style={{
              display: "block",
              borderRadius: "1rem",
              overflow: "hidden",
              backgroundColor: "rgba(10,14,20,0.75)",
              border: "1px solid #3f3f46",
            }}
          >
            <div
              style={{
                width: "100%",
                aspectRatio: "16 / 10",
                backgroundColor: "#111111",
                overflow: "hidden",
              }}
            >
              <img
                src={cert.image}
                alt={cert.title}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>

            <div style={{ padding: "1.25rem" }}>
              <div
                className="flex items-center justify-between"
                style={{ marginBottom: "0.25rem" }}
              >
                <h3
                  className="font-semibold"
                  style={{ fontSize: "1.05rem", color: "#ffffff" }}
                >
                  {cert.title}
                </h3>
                <ExternalLink
                  size={16}
                  className="transition-opacity opacity-60 group-hover:opacity-100"
                  style={{ color: "#d4d4d8" }}
                />
              </div>
              <p style={{ color: "#9ca3af", fontSize: "0.9rem" }}>
                {cert.issuer} &middot; {cert.date}
              </p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
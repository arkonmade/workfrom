import Link from "next/link";

export default function NotFound() {
  return (
    <div
      style={{
        minHeight: "80vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "#1f1f1f",
        color: "#ffffff",
        gap: "1rem",
        padding: "2rem",
        textAlign: "center",
      }}
    >
      <h1 style={{ fontSize: "3rem", fontWeight: 900, color: "#3f6f63" }}>
        404
      </h1>
      <h2 style={{ fontSize: "1.5rem", fontWeight: 600 }}>Spot Not Found</h2>
      <p style={{ color: "#8c8c8c", maxWidth: "400px", lineHeight: 1.6 }}>
        {"The page you're looking for doesn't exist or has been moved. Let's get you back on track."}
      </p>
      <Link
        href="/"
        style={{
          marginTop: "1rem",
          padding: "0.8rem 1.6rem",
          background: "#3f6f63",
          color: "#ffffff",
          borderRadius: "2rem",
          fontWeight: 500,
          fontSize: "1rem",
          textDecoration: "none",
          display: "inline-flex",
          alignItems: "center",
          gap: "0.4rem",
        }}
      >
        Back to Home
      </Link>
    </div>
  );
}

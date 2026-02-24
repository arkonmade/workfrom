"use client";

export default function Error({ error, reset }) {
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
      <h2 style={{ fontSize: "1.5rem", fontWeight: 600 }}>
        Something went wrong
      </h2>
      <p style={{ color: "#8c8c8c", maxWidth: "400px", lineHeight: 1.6 }}>
        {error?.message || "An unexpected error occurred. Please try again."}
      </p>
      <button
        onClick={() => reset()}
        style={{
          marginTop: "1rem",
          padding: "0.8rem 1.6rem",
          background: "#3f6f63",
          color: "#ffffff",
          borderRadius: "2rem",
          fontWeight: 500,
          fontSize: "1rem",
          border: "none",
          cursor: "pointer",
        }}
      >
        Try again
      </button>
    </div>
  );
}

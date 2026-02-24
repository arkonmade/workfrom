export default function SpotLoading() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#1f1f1f",
        gap: "0.8rem",
        flexDirection: "column",
      }}
    >
      <div
        style={{
          width: "2rem",
          height: "2rem",
          borderRadius: "50%",
          border: "3px solid #101211",
          borderTopColor: "#3f6f63",
          animation: "spin 0.8s linear infinite",
        }}
      />
      <span style={{ color: "#8c8c8c", fontSize: "0.85rem" }}>
        Loading spot details...
      </span>
    </div>
  );
}

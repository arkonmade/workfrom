export default function Loading() {
  return (
    <div
      style={{
        minHeight: "80vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#1f1f1f",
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
    </div>
  );
}

export default function StoryButton({ label, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        padding: "10px 18px",
        margin: "8px",
        borderRadius: "8px",
        border: "none",
        background: "#111827",
        color: "white",
        cursor: "pointer",
      }}
    >
      {label}
    </button>
  );
}

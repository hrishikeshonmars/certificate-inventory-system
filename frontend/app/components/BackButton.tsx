"use client";

export default function BackButton({ style = {} }) {
  return (
    <button
      type="button"
      onClick={() => window.history.back()}
      style={{
        marginBottom: 24,
        alignSelf: "flex-start",
        background: "#1976d2",
        color: "#fff",
        border: "none",
        borderRadius: 6,
        padding: "8px 18px",
        fontSize: 16,
        fontWeight: 500,
        cursor: "pointer",
        boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
        ...style,
      }}
    >
      ← Back
    </button>
  );
}

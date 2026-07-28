function LiveStatus({ recording }) {
  return (
    <div className="card">
      <h2>🔴 Live Status</h2>

      {recording === "Recording... 🔴" ? (
        <p style={{ color: "green", fontWeight: "bold" }}>
          🟢 AI Bot is listening...
        </p>
      ) : (
        <p style={{ color: "red", fontWeight: "bold" }}>
          🔴 AI Bot is idle
        </p>
      )}
    </div>
  );
}

export default LiveStatus;
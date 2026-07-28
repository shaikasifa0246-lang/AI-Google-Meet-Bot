function StatusCards({ status, recording, botStatus }) {
  return (
    <div className="cards">

      <div className="card">
        <h3>📡 Meeting</h3>
        <p>{status}</p>
      </div>

      <div className="card">
        <h3>🎤 Recording</h3>
        <p>{recording}</p>
      </div>

      <div className="card">
        <h3>🤖 AI Bot</h3>
        <p>{botStatus}</p>
      </div>

      <div className="card">
        <h3>👥 Participants</h3>
        <p>4 Members</p>
      </div>

    </div>
  );
}

export default StatusCards;
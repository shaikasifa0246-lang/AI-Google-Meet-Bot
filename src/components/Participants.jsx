function Participants() {
  const participants = [
    "👩 Sarah",
    "👨 John",
    "👩 Asifa",
    "🤖 AI Bot"
  ];

  return (
    <div className="card">
      <h2>👥 Participants</h2>

      {participants.map((person, index) => (
        <p key={index}>{person}</p>
      ))}
    </div>
  );
}

export default Participants;
function MeetingHistory() {
  const meetings = [
    {
      date: "28 Jul 2026",
      title: "Project Discussion",
      duration: "35 sec",
    },
    {
      date: "27 Jul 2026",
      title: "Frontend Review",
      duration: "18 min",
    },
  ];

  return (
    <div className="card">
      <h2>📂 Meeting History</h2>

      {meetings.map((meeting, index) => (
        <div key={index} style={{ marginBottom: "12px" }}>
          <strong>{meeting.title}</strong>
          <br />
          📅 {meeting.date}
          <br />
          ⏱ {meeting.duration}
          <hr />
        </div>
      ))}
    </div>
  );
}

export default MeetingHistory;
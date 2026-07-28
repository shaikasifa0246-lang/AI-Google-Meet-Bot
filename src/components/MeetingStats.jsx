function MeetingStats({ recordingTime }) {
  return (
    <div className="card">
      <h2>📊 Meeting Statistics</h2>

      <p>⏱ Duration: {recordingTime} sec</p>
      <p>👥 Participants: 4</p>
      <p>📝 Transcript Lines: 4</p>
      <p>✅ Tasks Assigned: 4</p>
    </div>
  );
}

export default MeetingStats;
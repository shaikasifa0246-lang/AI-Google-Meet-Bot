import { useState, useEffect} from "react";
import Header from "./components/Header";
import MeetingInfo from "./components/MeetingInfo";
import BotStatus from "./components/BotStatus";
import Transcript from "./components/Transcript";
import Summary from "./components/Summary";
import ActionItems from "./components/ActionItems";
import StatusCards from "./components/StatusCards";
import DiscussionPoints from "./components/DiscussionPoints";
import MeetingStats from "./components/MeetingStats";
import LiveStatus from "./components/LiveStatus";
import DownloadSummary from "./components/DownloadSummary";
import MeetingHistory from "./components/MeetingHistory";
import Participants from "./components/Participants";
import "./App.css";

function App() {
  const [status, setStatus] = useState("Not Connected");
  const [recording, setRecording] = useState("Not Started");
  const [summary, setSummary] = useState("No summary generated");
  const [meetingLink, setMeetingLink] = useState("");
  const [transcript, setTranscript] = useState("No transcript available");
  const [botStatus, setBotStatus] = useState("Waiting...");
  const [recordingTime, setRecordingTime] = useState(0);
  useEffect(() => {
  let timer;

  if (recording === "Recording... 🔴") {
    timer = setInterval(() => {
      setRecordingTime((prev) => prev + 1);
    }, 1000);
  }

  return () => clearInterval(timer);
}, [recording]);
  

  return (
    <div className="container">
      <Header />
      <input
        type="text"
        placeholder="Enter Google Meet Link"
        value={meetingLink}
        onChange={(e) => setMeetingLink(e.target.value)}
      />

      <p><strong>Meeting Link:</strong> {meetingLink || "Not Entered"}</p>

      <hr />

      <MeetingInfo />

      <StatusCards
  status={status}
  recording={recording}
  botStatus={botStatus}
/>
      <BotStatus botStatus={botStatus} />
      <LiveStatus recording={recording} />
      <Participants />
      <p><strong>Meeting Status:</strong> {status}</p>

      <p><strong>Recording:</strong> {recording}</p>
      <p><strong>Recording Time:</strong>{recordingTime} sec</p>

      <Transcript transcript={transcript} />

      <Summary summary={summary} />
      <DownloadSummary summary={summary} />
      <DiscussionPoints />
      <MeetingStats recordingTime={recordingTime} />
      <MeetingHistory />
      <ActionItems />

      <hr />

      <button
        onClick={() => {
          setStatus("Connected ✅");
          setBotStatus("Joined Meeting 🤖");
        }}
      >
        Join Meeting
      </button>

      <button
        style={{ marginLeft: "10px" }}
        onClick={() => {
          setRecording("Recording... 🔴");
          
          setBotStatus("Listening & Recording 🎤");
          setRecordingTime(1);
          setTranscript(`👩 Sarah: Good morning everyone.

👨 John: Welcome to today's meeting.

👩 Asifa: I'll build the React frontend.

🤖 AI Bot: Recording meeting successfully...`);
        }}
      >
        Start Recording
      </button>

      <button
        style={{ marginLeft: "10px" }}
        onClick={() => {
          setRecording("Recording Stopped ⏹️");
          setBotStatus("Transcript Generated ✅");
          
          setBotStatus("Processing Transcript... 🤖");
          setRecordingTime(0);
        }}
      >
        Stop Recording
      </button>

      <button
        style={{ marginLeft: "10px" }}
        onClick={() => {
          setSummary(`📌 Meeting Summary

✅ Meeting joined successfully.
✅ Recording completed.
✅ React frontend assigned to Asifa.
✅ Next meeting tomorrow at 10:00 AM.`);

          setBotStatus("Summary Generated ✅");
          setStatus("Meeting Completed ✅");
        }}
      >
        Generate Summary
      </button>
    </div>
  );
}

export default App;
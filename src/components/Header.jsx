function Header() {
  return (
    <div>
      <h1>🤖 AI Google Meet Bot</h1>

      <p><strong>Date:</strong> {new Date().toLocaleDateString()}</p>

      <p><strong>Time:</strong> {new Date().toLocaleTimeString()}</p>
    </div>
  );
}

export default Header;
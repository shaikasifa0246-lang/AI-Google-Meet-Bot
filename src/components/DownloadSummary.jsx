function DownloadSummary({ summary }) {
  const downloadSummary = () => {
    const element = document.createElement("a");

    const file = new Blob([summary], {
      type: "text/plain",
    });

    element.href = URL.createObjectURL(file);
    element.download = "Meeting_Summary.txt";

    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <button onClick={downloadSummary}>
      📥 Download Summary
    </button>
  );
}

export default DownloadSummary;
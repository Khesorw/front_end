


import React, { useState } from "react";
import RecordRTC from "recordrtc";

export default function Recorder({ onSave }) {
  const [recorder, setRecorder] = useState(null);
  const [audioUrl, setAudioUrl] = useState(null);
  const [isRecording, setIsRecording] = useState(false);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const newRecorder = new RecordRTC(stream, {
        type: "audio",
        mimeType: "audio/wav",
      });
      newRecorder.startRecording();
      setRecorder(newRecorder);
      setIsRecording(true);
      setAudioUrl(null); // clear any previous recording
    } catch (err) {
      console.error("Error accessing microphone:", err);
    }
  };

  const stopRecording = () => {
    if (!recorder) return;
    recorder.stopRecording(() => {
      const blob = recorder.getBlob();
      const url = URL.createObjectURL(blob);
      setAudioUrl(url);
      setIsRecording(false);

      if (onSave) onSave(blob); // send blob to parent if needed
    });
  };

  const deleteRecording = () => {
    setAudioUrl(null);
    setRecorder(null);
    setIsRecording(false);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
      {!isRecording && !audioUrl && (
        <button onClick={startRecording}>🎙 Start Recording</button>
      )}

      {isRecording && (
        <button onClick={stopRecording}>⏹ Stop Recording</button>
      )}

      {audioUrl && (
        <div>
          <audio controls src={audioUrl}></audio>
          <div style={{ marginTop: "8px" }}>
            <button onClick={deleteRecording}>🗑 Delete & Re-record</button>
            <button onClick={startRecording} style={{ marginLeft: "8px" }}>
              🔁 Re-record
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

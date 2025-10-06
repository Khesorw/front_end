// import { useState } from "react";

// import RecordRTC from "recordrtc";

// export default function Recorder({inferLang = "en", srcLang = "ar"}) {
//   const [recorder, setRecorder] = useState(null);
//   const [audioUrl, setAudioUrl] = useState(null);

//   const startRecording = async () => {
//     const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
//     const newRecorder = new RecordRTC(stream, {
//       type: "audio",
//       mimeType: "audio/wav",  // Ensures WAV output
//     });
//     newRecorder.startRecording();
//     setRecorder(newRecorder);
//   };

//   const stopRecording = () => {
//     recorder.stopRecording(() => {
//       const blob = recorder.getBlob();
//       const url = URL.createObjectURL(blob);
//       setAudioUrl(url);
//     });
//   };

//   return (
//     <div>
//       <button onClick={startRecording}>🎙 Start</button>
//       <button onClick={stopRecording}>⏹ Stop</button>
//       {audioUrl && (
//         <div>
//           <audio controls src={audioUrl}></audio>
//           <a href={audioUrl} download="recording.wav">Download WAV</a>
//         </div>
//       )}
//     </div>
//   );
// }



import React, { useState } from "react";
import RecordRTC from "recordrtc";

export default function Recorder({ onSave }) {
  const [recorder, setRecorder] = useState(null);
  const [audioUrl, setAudioUrl] = useState(null);

  const startRecording = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const newRecorder = new RecordRTC(stream, {
      type: "audio",
      mimeType: "audio/wav",
    });
    newRecorder.startRecording();
    setRecorder(newRecorder);
  };

  const stopRecording = () => {
    if (!recorder) return;
    recorder.stopRecording(() => {
      const blob = recorder.getBlob();
      const url = URL.createObjectURL(blob);
      setAudioUrl(url);

      if (onSave) onSave(blob); // 🔹 send blob back up
    });
  };

  return (
    <div>
      <button onClick={startRecording}>🎙 Start</button>
      <button onClick={stopRecording}>⏹ Stop</button>
      {audioUrl && <audio controls src={audioUrl}></audio>}
    </div>
  );
}

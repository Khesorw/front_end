

import React, { useState } from "react";
import "./languageselector.css";
import Recorder from "../Record/RecordAudio";
// import farsiAudio from "../../assets/recordings/max_files/farsi.mp3";

const languages = [
  { code: "en", name: "English" },
  { code: "fr", name: "French" },
  { code: "es", name: "Spanish" },
  { code: "de", name: "German" },
  { code: "it", name: "Italian" },
  { code: "zh", name: "Chinese" },
  { code: "ja", name: "Japanese" },
  { code: "ru", name: "Russian" },
  { code: "ar", name: "Arabic" },
  { code: "hi", name: "Hindi" },
  { code: "fa", name: "Persian" },
];





const LanguageSelector = () => {
  const [ngoLang, setNgoLang] = useState("en");
  const [refugeeLang, setRefugeeLang] = useState("ar");
  const [ngoAudio, setNgoAudio] = useState(null);
  const [refugeeAudio, setRefugeeAudio] = useState(null);
  const [ngoTranslatedAudio, setNgoTranslatedAudio] = useState(null);
  const [refugeeTranslatedAudio, setRefugeeTranslatedAudio] = useState(null);
  const [loadingNgo, setLoadingNgo] = useState(false);
  const [loadingRefugee, setLoadingRefugee] = useState(false);

  //https://lucinda-synetic-subdistinctively.ngrok-free.dev/
  const FASTAPI_URL =
    "https://lucinda-synetic-subdistinctively.ngrok-free.dev/translate";




  // 🔹 Upload a blob to FastAPI
const uploadForTranslation = async (blob, sourceLang, targetLang, setTranslatedAudio, setLoading) => {
  if (!blob) {
    alert("Please record an audio first!");
    return;
  }

  setLoading(true);

  try {
    const file = new File([blob], "recording.mp3", { type: "audio/mpeg" });
    const formData = new FormData();
    formData.append("file", file);
    formData.append("source_lang", sourceLang);
    formData.append("target_lang", targetLang);

    const response = await fetch(FASTAPI_URL, {
      method: "POST",
      body: formData,
    });

    if (!response.ok) {
      console.error("❌ Upload failed:", response.statusText);
      alert("Upload failed!");
      return;
    }

    // ✅ Get translated audio file
    const translatedBlob = await response.blob();
    const audioUrl = URL.createObjectURL(translatedBlob);
    setTranslatedAudio(audioUrl);

    console.log(`✅ Translated ${sourceLang} → ${targetLang} audio ready`);
  } catch (error) {
    console.error("⚠️ Error uploading audio:", error);
    alert("Error during upload. Check console.");
  } finally {
    setLoading(false);
  }
};


  // // 🔹 NGO submit
  // const handleNgoSubmit = (e) => {
  //   e.preventDefault();
  //   uploadForTranslation(ngoAudio, ngoLang, setNgoTranslatedAudio, setLoadingNgo);
  // };

  // // 🔹 Client submit
  // const handleRefugeeSubmit = (e) => {
  //   e.preventDefault();
  //   uploadForTranslation(refugeeAudio, refugeeLang, setRefugeeTranslatedAudio, setLoadingRefugee);
  // };

  // NGO speaks in ngoLang, translate → refugeeLang
const handleNgoSubmit = (e) => {
  e.preventDefault();
  uploadForTranslation(ngoAudio, ngoLang, refugeeLang, setNgoTranslatedAudio, setLoadingNgo);
};

// Client speaks in refugeeLang, translate → ngoLang
const handleRefugeeSubmit = (e) => {
  e.preventDefault();
  uploadForTranslation(refugeeAudio, refugeeLang, ngoLang, setRefugeeTranslatedAudio, setLoadingRefugee);
};


  return (
    <div className="language-selector-ui">
      {/* NGO PANEL */}
      <div className="language-panel">
        <h2 className="panel-title">NGO</h2>
        <select value={ngoLang} onChange={(e) => setNgoLang(e.target.value)} className="dropdown">
          {languages.map((lang) => (
            <option key={lang.code} value={lang.code}>
              {lang.name}
            </option>
          ))}
        </select>

        <div className="mt-4">
          <Recorder onSave={(blob) => setNgoAudio(blob)} />
        </div>

        <button
          className="button-red mt-2"
          onClick={handleNgoSubmit}
          disabled={loadingNgo}
        >
          {loadingNgo ? "Processing..." : "Translate NGO Audio"}
        </button>

        {/* Translated NGO Audio */}
        {ngoTranslatedAudio && (
          <div className="mt-4 border rounded p-2 bg-gray-50">
            <h4>Translated English Audio (NGO):</h4>
            <audio controls src={ngoTranslatedAudio} />
          </div>
        )}
      </div>

      {/* CLIENT PANEL */}
      <div className="language-panel">
        <h2 className="panel-title">Client</h2>
        <select
          value={refugeeLang}
          onChange={(e) => setRefugeeLang(e.target.value)}
          className="dropdown"
        >
          {languages.map((lang) => (
            <option key={lang.code} value={lang.code}>
              {lang.name}
            </option>
          ))}
        </select>

        <div className="mt-4">
          <Recorder onSave={(blob) => setRefugeeAudio(blob)} />
        </div>

        <button
          className="button-red mt-2"
          onClick={handleRefugeeSubmit}
          disabled={loadingRefugee}
        >
          {loadingRefugee ? "Processing..." : "Translate Client Audio"}
        </button>

        {/* Translated Client Audio */}
        {refugeeTranslatedAudio && (
          <div className="mt-4 border rounded p-2 bg-gray-50">
            <h4>Translated English Audio (Client):</h4>
            <audio controls src={refugeeTranslatedAudio} />
          </div>
        )}
      </div>
    </div>
  );
};

export default LanguageSelector;

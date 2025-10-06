// import React, { useState } from "react";
// import "./languageselector.css";
// import CallHistory from "../CallHistory/callhistory";
// import Contacts from "../Contacts/contact";
// import Recorder from "../Record/RecordAudio";

// const languages = [
//     { code: "en", name: "English" },
//     { code: "fr", name: "French" },
//     { code: "es", name: "Spanish" },
//     { code: "de", name: "German" },
//     { code: "it", name: "Italian" },
//     { code: "zh", name: "Chinese" },
//     { code: "ja", name: "Japanese" },
//     { code: "ru", name: "Russian" },
//     { code: "ar", name: "Arabic" },
//     { code: "hi", name: "Hindi" },
//     { code: "fa", name: "Persian" },
// ];

// const LanguageSelector = ({ onSelect }) => {
//     const [ngoLang, setNgoLang] = useState("en");
//     const [refugeeLang, setRefugeeLang] = useState("ar");
//     const [suggestedNgo, setSuggestedNgo] = useState({ name: "Jamal", flag: "🇫🇷" });
//     const [suggestedRefugee, setSuggestedRefugee] = useState({ name: "Amina", flag: "🇫🇷" });
//     const [frenchToggle, setFrenchToggle] = useState(true);

//     const handleNgoChange = (e) => {
//         setNgoLang(e.target.value);
//         if (onSelect) onSelect(e.target.value, refugeeLang);
//     };

//     const handleRefugeeChange = (e) => {
//         setRefugeeLang(e.target.value);
//         if (onSelect) onSelect(ngoLang, e.target.value);
//     };

//     const handleFrenchToggle = () => {
//         setFrenchToggle((prev) => !prev);
//     };

//     return (
//         <div className="language-selector-ui">
//             {/* NGO Language Panel */}
//             <div className="language-panel">
//                 <h2 className="panel-title">Select NGO Languages</h2>
//                 <div className="input-group">
//                     {/* <span className="label-blue">Select Language</span> */}
//                     <select value={ngoLang} onChange={handleNgoChange} className="dropdown">
//                         {languages.map((lang) => (
//                             <option key={lang.code} value={lang.code}>{lang.name}</option>
//                         ))}
//                     </select>
//                 </div>
//                 <div className="mt-4">
//                     <Recorder />
//                 </div>
//             </div>

//             {/* Refugee Language Panel */}
//             <div className="language-panel">
//                 <h2 className="panel-title">Select Client Languages</h2>
//                 <div className="input-group">
//                     {/* <span className="label-blue">Select Client Language</span> */}
//                     <select value={refugeeLang} onChange={handleRefugeeChange} className="dropdown">
//                         {languages.map((lang) => (
//                             <option key={lang.code} value={lang.code}>{lang.name}</option>
//                         ))}
//                     </select>
//                 </div>
   


//             {/* 🔹 Add Recorder here */}
//             <div className="mt-4">
//                 <Recorder />
//             </div>

//             </div>
//         </div>
//     );
// };

// export default LanguageSelector;








import CallHistory from "../CallHistory/callhistory";
import Contacts from "../Contacts/contact";



// 

import React, { useState } from "react";
import "./languageselector.css";
import Recorder from "../Record/RecordAudio";
import farsiAudio from "../../assets/recordings/max_files/farsi.mp3";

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



/**for test purpose sends the farsi.mp3 file and update the dom after it receavied the translated audio file */
// const LanguageSelector = ({ onSelect }) => {
//   const [ngoLang, setNgoLang] = useState("en");
//   const [refugeeLang, setRefugeeLang] = useState("ar");
//   const [ngoAudio, setNgoAudio] = useState(null);
//   const [refugeeAudio, setRefugeeAudio] = useState(null);
//   const [ngoTranslatedAudio, setNgoTranslatedAudio] = useState(null);
//   const [refugeeTranslatedAudio, setRefugeeTranslatedAudio] = useState(null);
//   const [loading, setLoading] = useState(false);

//   const handleNgoChange = (e) => setNgoLang(e.target.value);
//   const handleRefugeeChange = (e) => setRefugeeLang(e.target.value);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);

//     try {
//       // Example: For now just using farsiAudio file for testing
//       const response = await fetch(farsiAudio);
//       const blob = await response.blob();

//       const file = new File([blob], "farsi.mp3", { type: "audio/mpeg" });

//       const formData = new FormData();
//       formData.append("file", file);
//       formData.append("lang_id", ngoLang);

//       const uploadResponse = await fetch(
//         "https://lucinda-synetic-subdistinctively.ngrok-free.dev/translate",
//         {
//           method: "POST",
//           body: formData,
//         }
//       );

//       if (!uploadResponse.ok) {
//         console.error("❌ Upload failed:", uploadResponse.statusText);
//         alert("Upload failed!");
//         return;
//       }

//       // ✅ Get the translated English audio blob
//       const translatedBlob = await uploadResponse.blob();
//       const audioUrl = URL.createObjectURL(translatedBlob);

//       // Set translated audio URL to play later
//       setNgoTranslatedAudio(audioUrl);

//       console.log("✅ Translation complete, audio ready to play!");
//     } catch (error) {
//       console.error("⚠️ Error during upload:", error);
//       alert("Error uploading file. Check console for details.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <form className="language-selector-ui" onSubmit={handleSubmit}>
//       {/* NGO Language Panel */}
//       <div className="language-panel">
//         <h2 className="panel-title">NGO</h2>
//         <select value={ngoLang} onChange={handleNgoChange} className="dropdown">
//           {languages.map((lang) => (
//             <option key={lang.code} value={lang.code}>
//               {lang.name}
//             </option>
//           ))}
//         </select>

//         <div className="mt-4">
//           <Recorder onSave={(blob) => setNgoAudio(blob)} />
//         </div>

//         {/* 🎧 Translated Audio Player */}
//         {ngoTranslatedAudio && (
//           <div className="mt-4 border rounded p-2 bg-gray-50">
//             <h4>Translated English Audio:</h4>
//             <audio controls src={ngoTranslatedAudio} />
//           </div>
//         )}
//       </div>

//       {/* Client Language Panel */}
//       <div className="language-panel">
//         <h2 className="panel-title">Client</h2>
//         <select
//           value={refugeeLang}
//           onChange={handleRefugeeChange}
//           className="dropdown"
//         >
//           {languages.map((lang) => (
//             <option key={lang.code} value={lang.code}>
//               {lang.name}
//             </option>
//           ))}
//         </select>

//         <div className="mt-4">
//           <Recorder onSave={(blob) => setRefugeeAudio(blob)} />
//         </div>

//         {/* 🎧 Translated Audio Player for Client */}
//         {refugeeTranslatedAudio && (
//           <div className="mt-4 border rounded p-2 bg-gray-50">
//             <h4>Translated English Audio:</h4>
//             <audio controls src={refugeeTranslatedAudio} />
//           </div>
//         )}
//       </div>

//       <div className="mt-4">
//         <button type="submit" className="button-red" disabled={loading}>
//           {loading ? "Processing..." : "Submit for Translation"}
//         </button>
//       </div>
//     </form>
//   );
// };

// export default LanguageSelector;



const LanguageSelector = () => {
  const [ngoLang, setNgoLang] = useState("en");
  const [refugeeLang, setRefugeeLang] = useState("ar");
  const [ngoAudio, setNgoAudio] = useState(null);
  const [refugeeAudio, setRefugeeAudio] = useState(null);
  const [ngoTranslatedAudio, setNgoTranslatedAudio] = useState(null);
  const [refugeeTranslatedAudio, setRefugeeTranslatedAudio] = useState(null);
  const [loadingNgo, setLoadingNgo] = useState(false);
  const [loadingRefugee, setLoadingRefugee] = useState(false);

  const FASTAPI_URL =
    "https://lucinda-synetic-subdistinctively.ngrok-free.dev/transcribe-translate";

  // 🔹 Upload a blob to FastAPI
  const uploadForTranslation = async (blob, lang_id, setTranslatedAudio, setLoading) => {
    if (!blob) {
      alert("Please record an audio first!");
      return;
    }

    setLoading(true);

    try {
      const file = new File([blob], "recording.mp3", { type: "audio/mpeg" });
      const formData = new FormData();
      formData.append("file", file);
      formData.append("lang_id", lang_id);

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

      console.log(`✅ Translated ${lang_id} → English audio ready`);
    } catch (error) {
      console.error("⚠️ Error uploading audio:", error);
      alert("Error during upload. Check console.");
    } finally {
      setLoading(false);
    }
  };

  // 🔹 NGO submit
  const handleNgoSubmit = (e) => {
    e.preventDefault();
    uploadForTranslation(ngoAudio, ngoLang, setNgoTranslatedAudio, setLoadingNgo);
  };

  // 🔹 Client submit
  const handleRefugeeSubmit = (e) => {
    e.preventDefault();
    uploadForTranslation(refugeeAudio, refugeeLang, setRefugeeTranslatedAudio, setLoadingRefugee);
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

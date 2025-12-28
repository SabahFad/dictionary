import { useState } from "react";
import "./App.css";

function App() {
  const [word, setWord] = useState("");
  const [result, setResult] = useState(null);
  const [arabic, setArabic] = useState("");
  const [error, setError] = useState("");

  const searchWord = async () => {
    setError("");
    setResult(null);
    setArabic("");

    if (!word.trim()) {
      setError("Please enter a word.");
      return;
    }

    try {
      // جلب التعريف الإنجليزي
      const res = await fetch(
        `https://api.dictionaryapi.dev/api/v2/entries/en/${word.toLowerCase()}`
      );

      if (!res.ok) {
        throw new Error("Word not found");
      }

      const data = await res.json();
      setResult(data[0]);

   
      try {
        const translationRes = await fetch(
          `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=ar&dt=t&q=${encodeURIComponent(
            word
          )}`
        );

        if (translationRes.ok) {
          const translationData = await translationRes.json();
       
          const translatedText = translationData[0][0][0];
          setArabic(translatedText || "Translation not available.");
        } else {
          setArabic("Translation service unavailable.");
        }
      } catch (err) {
        setArabic("Translation failed.");
      }

    } catch (err) {
      setError(
        "No definition found. Make sure the word is in English and spelled correctly."
      );
    }
  };

  return (
    <div className="container">
      <h1>Campus Dictionary</h1>

      <input
        type="text"
        placeholder="Enter an English word"
        value={word}
        onChange={(e) => setWord(e.target.value)}
      />

      <button onClick={searchWord}>Search</button>

      {error && <p className="error">{error}</p>}

      {result && (
        <div className="result">
          <h2>{result.word}</h2>
          <p><strong>English Definition:</strong> {result.meanings[0].definitions[0].definition}</p>
          {arabic && <p><strong>Arabic Translation of Word:</strong> {arabic}</p>}
        </div>
      )}
      <h3>**ملاجظة : التطبيق لا يعمل الا عند ادخال كلمة واحدة فقط**</h3>
    </div>
  );
}

export default App;

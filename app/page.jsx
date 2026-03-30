'use client';
import { useState } from "react";

export default function Page() {
  const [cv, setCv] = useState("");
  const [jd, setJd] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const generateCV = async () => {
    setLoading(true);
    setOutput("");

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({ cv, jd })
      });

      const data = await res.json();
      setOutput(data.result || "No response");
    } catch (e) {
      setOutput("Error generating CV");
    }

    setLoading(false);
  };

  return (
    <div style={{maxWidth: 900, margin: "40px auto", padding: 20}}>
      <h1 style={{fontSize: 28, fontWeight: "bold"}}>AI CV Tailoring Tool</h1>

      <div style={{marginTop: 20}}>
        <h3>Paste Your CV</h3>
        <textarea
          style={{width: "100%", height: 150}}
          value={cv}
          onChange={(e)=>setCv(e.target.value)}
        />
      </div>

      <div style={{marginTop: 20}}>
        <h3>Paste Job Description</h3>
        <textarea
          style={{width: "100%", height: 150}}
          value={jd}
          onChange={(e)=>setJd(e.target.value)}
        />
      </div>

      <button onClick={generateCV} style={{marginTop:20, padding:"10px 20px"}}>
        {loading ? "Generating..." : "Generate Tailored CV"}
      </button>

      {output && (
        <div style={{marginTop:20, whiteSpace:"pre-wrap", background:"#fff", padding:15}}>
          <h3>Output</h3>
          {output}
        </div>
      )}
    </div>
  );
}

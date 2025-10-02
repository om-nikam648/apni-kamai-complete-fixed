import React from "react";
import "./style.css";

export default function App(): JSX.Element {
  return (
    <div style={{ padding: 24, fontFamily: "Arial, sans-serif" }}>
      <h1>Apni Kamai — Minimal CRA Build</h1>
      <p>
        The original project contained a React <code>App.tsx</code> which referenced many other
        components that were not present in the uploaded zip. To avoid build failures, this
        minimal App is provided so you can build & deploy immediately.
      </p>
      <p>
        The full original files are preserved in <code>/original_files</code> and the original
        React App (if any) is saved as <code>src/LegacyApp.tsx</code> for your reference.
      </p>
      <hr />
      <p>
        Next steps:
      </p>
      <ol>
        <li>Run <code>npm install</code></li>
        <li>Run <code>npm start</code> to test locally</li>
        <li>Run <code>npm run build</code> and deploy the <code>build/</code> folder to Netlify/Vercel/Firebase</li>
      </ol>
    </div>
  );
}

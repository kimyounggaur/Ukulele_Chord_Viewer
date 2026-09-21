import React from "react";
import ReactDOM from "react-dom/client";
import { HashRouter } from "react-router-dom";
import App from "./App";
import { AppErrorBoundary } from "./components/AppErrorBoundary";
import { ChordAudioProvider } from "./audio/ChordAudioProvider";
import "./styles/globals.css";

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("앱 루트 요소를 찾을 수 없습니다.");
}

rootElement.removeAttribute("data-bootstrap-pending");
try {
  window.sessionStorage.removeItem("ukulele-chord-viewer:bootstrap-recovery");
} catch {
  // Session storage can be blocked in private or restricted browser contexts.
}

ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <AppErrorBoundary>
      <ChordAudioProvider>
        <HashRouter>
          <App />
        </HashRouter>
      </ChordAudioProvider>
    </AppErrorBoundary>
  </React.StrictMode>,
);

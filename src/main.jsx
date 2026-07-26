import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./styles.css";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Uygulama oluşturulurken hata oluştu:", error, errorInfo);
  }

  render() {
    if (this.state.error) {
      return (
        <main style={{ padding: "32px", fontFamily: "Arial, sans-serif", color: "#7f1425" }}>
          <h1>Sayfa yüklenirken bir hata oluştu</h1>
          <pre style={{ whiteSpace: "pre-wrap", color: "#222" }}>
            {this.state.error.message}
          </pre>
        </main>
      );
    }

    return this.props.children;
  }
}

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("React uygulaması için #root elementi bulunamadı.");
}

createRoot(rootElement).render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>
);

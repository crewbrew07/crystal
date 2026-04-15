import { RouterProvider } from "react-router";
import { router } from "./routes";
import { Component, ReactNode } from "react";
import { Chatbot } from "./components/Chatbot";
import { ThemeProvider } from "./context/ThemeContext";

class ErrorBoundary extends Component<{ children: ReactNode }, { error: Error | null }> {
  state = { error: null };
  static getDerivedStateFromError(error: Error) { return { error }; }
  render() {
    if (this.state.error) {
      const err = this.state.error as Error;
      return (
        <div style={{ background: "#0B1215", color: "#1DA8C6", padding: 40, fontFamily: "monospace", minHeight: "100vh" }}>
          <h1 style={{ color: "#ff4444", fontSize: 24 }}>App Error</h1>
          <pre style={{ whiteSpace: "pre-wrap", marginTop: 16 }}>{err.message}</pre>
          <pre style={{ whiteSpace: "pre-wrap", marginTop: 8, opacity: 0.6, fontSize: 12 }}>{err.stack}</pre>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  return (
    <ThemeProvider>
      <ErrorBoundary>
        <RouterProvider router={router} />
        <Chatbot />
      </ErrorBoundary>
    </ThemeProvider>
  );
}

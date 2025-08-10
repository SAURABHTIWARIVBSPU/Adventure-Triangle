import { BrowserRouter } from 'react-router-dom';
import AppRoutes from './routes/AppRoutes';
import Chatbot from './components/common/Chatbot';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import React, { useState } from "react";
import Particles from "react-tsparticles";
import "./App.css";

// Add ErrorBoundary to identify problematic component
class ErrorBoundary extends React.Component {
  state = { hasError: false, error: null };
  
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }
  
  componentDidCatch(error, errorInfo) {
    console.log("Error in component:", errorInfo.componentStack);
  }
  
  render() {
    if (this.state.hasError) {
      return (
        <div className="p-4 text-center">
          <h2 className="text-xl font-bold text-red-600">Component Error</h2>
          <p className="text-gray-700">{this.state.error.message}</p>
          <pre className="text-xs text-left">{this.state.error.stack}</pre>
          <button 
            className="mt-4 px-4 py-2 bg-blue-500 text-white rounded"
            onClick={() => this.setState({ hasError: false })}
          >
            Try Again
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

function AnimatedBackground({ type }) {
  if (type === "gradient") {
    return <div className="animated-gradient-bg"></div>;
  }
  if (type === "video") {
    return (
      <video
        autoPlay
        loop
        muted
        className="video-bg"
        style={{
          position: "fixed",
          width: "100vw",
          height: "100vh",
          objectFit: "cover",
          zIndex: -1,
          top: 0,
          left: 0,
        }}
      >
        <source src="/videos/v1.mp4" type="video/mp4" />
      </video>
    );
  }
  if (type === "particles") {
    return (
      <Particles
        className="particles-bg"
        style={{
          position: "fixed",
          width: "100vw",
          height: "100vh",
          zIndex: -1,
          top: 0,
          left: 0,
        }}
        options={{
          background: { color: "transparent" },
          particles: {
            color: { value: "#ffffff" },
            links: { enable: true, color: "#ffffff" },
            move: { enable: true, speed: 2 },
            number: { value: 50 },
            size: { value: 3 }
          }
        }}
      />
    );
  }
  return null;
}

function App() {
  const [bgType, setBgType] = useState("gradient");

  return (
    <BrowserRouter>
      <AnimatedBackground type={bgType} />
      <div style={{ position: "relative", zIndex: 1 }}>
        <button onClick={() => setBgType("gradient")}>Gradient</button>
        <button onClick={() => setBgType("video")}>Video</button>
        <button onClick={() => setBgType("particles")}>Particles</button>
        
        {/* Wrap AppRoutes with ErrorBoundary */}
        <ErrorBoundary>
          <AppRoutes />
        </ErrorBoundary>
        
        <Chatbot />
        <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} 
                        newestOnTop={false} closeOnClick rtl={false} pauseOnFocusLoss 
                        draggable pauseOnHover />
      </div>
    </BrowserRouter>
  );
}

export default App;
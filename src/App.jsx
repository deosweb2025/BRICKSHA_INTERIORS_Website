import React, { Component, lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "./components/layout/MainLayout";

const Home = lazy(() => import("./pages/Home"));
const About = lazy(() => import("./pages/About"));
const Services = lazy(() => import("./pages/Services"));
const ServiceDetails = lazy(() => import("./pages/ServiceDetails"));
const Gallery = lazy(() => import("./pages/Gallery"));
const Contact = lazy(() => import("./pages/Contact"));
const NotFound = lazy(() => import("./pages/NotFound"));

class RouteErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#F7F4EF] flex flex-col items-center justify-center px-6 text-center">
          <p className="text-xs uppercase tracking-[0.22em] text-[#A65D3B] font-semibold mb-3">
            Bricksha Interiors &amp; Landscapers
          </p>
          <h1 className="font-serif text-3xl text-[#16261E] font-semibold mb-3">
            Page Update Available
          </h1>
          <p className="text-sm text-[#615D56] max-w-md mb-6">
            A newer version of this page was deployed. Please reload to continue.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="px-6 py-3 bg-[#16261E] text-[#F7F4EF] text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#A65D3B] transition-colors cursor-pointer"
          >
            Reload Page
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

function App() {
  return (
    <BrowserRouter>
      <RouteErrorBoundary>
        <Suspense
          fallback={
            <div
              role="status"
              aria-label="Loading page"
              className="min-h-screen bg-[#F7F4EF] flex items-center justify-center"
            >
              <div className="w-8 h-8 rounded-full border-2 border-[#C5A059]/40 border-t-[#16261E] animate-spin" />
            </div>
          }
        >
          <Routes>
            <Route element={<MainLayout />}>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
              <Route path="/services/:slug" element={<ServiceDetails />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </Suspense>
      </RouteErrorBoundary>
    </BrowserRouter>
  );
}

export default App;

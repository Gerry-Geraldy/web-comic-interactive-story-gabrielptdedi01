import { BrowserRouter, Routes, Route } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import StoryPage from "./pages/StoryPage";

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<StoryPage />} />
        <Route path="/:sceneId" element={<StoryPage />} />
      </Routes>
    </BrowserRouter>
  );
}

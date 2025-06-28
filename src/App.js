import { Routes, Route, BrowserRouter } from "react-router-dom";
import "./App.css";
import React from "react";
import Home from "./pages/dashboard/page";
import Allcourse from "./pages/StdCourse/Allcourse";
import Myprogram from "./pages/Myprogram/page";
import VideoLectures from "./pages/StdCourse/videosection/VideoLectures";
import Liveclass from "./pages/Liveclass/page";
import CertificateSection from "./pages/Achivements/Certifecats/CertificatePage";
function App() {
  return (
    <>  
      <BrowserRouter>
        <Routes>
          <Route path="/dashboard" element={<Home />} />
          <Route path="/mycourse/allcourse" element={<Allcourse />} />
          <Route path="/mycourse/videolectures" element={<VideoLectures />} />
          <Route path="/myprogram" element={<Myprogram />} />
          <Route path="/Liveclass" element={<Liveclass />} />
          <Route path="/Achivements" element={<CertificateSection />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;

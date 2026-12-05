
import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";
import NovBannerPopup from "./components/novbannerpopup";

import Home from "./pages/Home";
import About from "./pages/About";
import Beliefs from "./pages/Beliefs";
import Ministries from "./pages/Ministries";
import WhatsHappening from "./pages/WhatsHappening";
import Sermons from "./pages/Sermons";
import Gallery from "./pages/Gallery";
import Give from "./pages/Give";
import PrayerRequest from "./pages/PrayerRequest";
import GetInTouch from "./pages/GetInTouch.jsx";
import ChristianChurchThomastown from "./pages/ChristianChurchThomastown.jsx";

const seoData = {
  "/": {
    title: "Jesus Family Church Australia | Church in Thomastown, Melbourne",
    description:
      "Welcome to Jesus Family Church Australia, a multicultural Christian church in Thomastown, Melbourne. Join us for Sunday worship, prayer and fellowship in Telugu, Tamil, Malayalam, Hindi, English and Sinhala."
  },
  "/about": {
    title: "About Us | Jesus Family Church, Thomastown Melbourne",
    description:
      "Meet Senior Pastor Edward Wesley and learn the vision and mission of Jesus Family Church, a multicultural Christian church in Thomastown, Melbourne."
  },
  "/christian-beliefs": {
    title: "Our Christian Beliefs | Jesus Family Church Australia",
    description:
      "Discover the Christian beliefs and faith that guide Jesus Family Church Australia and our community in Melbourne."
  },
  "/ministries": {
    title: "Church Ministries | Jesus Family Church Australia",
    description:
      "Explore our church ministries for children, youth, men and women at Jesus Family Church Australia in Thomastown, Melbourne."
  },
  "/whats-happening": {
    title: "Church Events and Activities | Jesus Family Church Australia",
    description:
      "Find upcoming church events, Sunday services, Bible studies, prayer meetings and fellowship activities in Melbourne."
  },
  "/sermons": {
    title: "Sermons and Messages | Jesus Family Church Australia",
    description:
      "Watch sermons and Bible messages from Jesus Family Church Australia and grow in your Christian faith."
  },
  "/gallery": {
    title: "Church Photo Gallery | Jesus Family Church Australia",
    description:
      "Explore photos of worship services, church gatherings, fellowship and community life at Jesus Family Church Australia."
  },
  "/give": {
    title: "Give and Support Our Church | Jesus Family Church Australia",
    description:
      "Learn how to support the ministry and mission of Jesus Family Church Australia through giving."
  },
  "/prayer-request": {
    title: "Prayer Request | Jesus Family Church Australia",
    description:
      "Share your prayer request with Jesus Family Church Australia. We would be glad to pray with you."
  },
  "/get-in-touch": {
    title: "Contact Us | Jesus Family Church Australia",
    description:
      "Contact Jesus Family Church Australia in Thomastown, Melbourne. Find our location, service information and contact details."
  },
  "/christian-church-thomastown": {
    title: "Christian Church in Thomastown | Jesus Family Church",
    description:
      "Jesus Family Church Australia is a multicultural Christian church in Thomastown, Melbourne. Join us on Sundays, 2:30 PM to 4:30 PM, at Spring Street Hall."
  }
};

function setHead(tag, attrs, value, valueAttr = "content") {
  const selector =
    tag +
    Object.entries(attrs)
      .map(([k, v]) => `[${k}="${v}"]`)
      .join("");

  let el = document.head.querySelector(selector);

  if (!el) {
    el = document.createElement(tag);
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
    document.head.appendChild(el);
  }

  el.setAttribute(valueAttr, value);
}

function SEOManager() {
  const location = useLocation();

  useEffect(() => {
    const path = location.pathname.replace(/\/+$/, "") || "/";
    const page = seoData[path] || seoData["/"];
    const pageUrl = `https://www.jesusfamilychurchaustralia.org${path}`;

    document.title = page.title;
    setHead("meta", { name: "description" }, page.description);
    setHead("link", { rel: "canonical" }, pageUrl, "href");
    setHead("meta", { property: "og:title" }, page.title);
    setHead("meta", { property: "og:description" }, page.description);
    setHead("meta", { property: "og:url" }, pageUrl);
    setHead("meta", { name: "twitter:title" }, page.title);
    setHead("meta", { name: "twitter:description" }, page.description);
  }, [location.pathname]);

  return null;
}

function App() {
  return (
    <div className="app">
      <SEOManager />

      <NovBannerPopup />

      <Header />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/christian-beliefs" element={<Beliefs />} />
          <Route path="/ministries" element={<Ministries />} />
          <Route path="/whats-happening" element={<WhatsHappening />} />
          <Route path="/sermons" element={<Sermons />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/give" element={<Give />} />
          <Route path="/prayer-request" element={<PrayerRequest />} />
          <Route path="/get-in-touch" element={<GetInTouch />} />
          <Route path="/christian-church-thomastown" element={<ChristianChurchThomastown />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;
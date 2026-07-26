import React, { useEffect, useState } from "react";
import { findPage } from "./data/index.js";
import {
  TopBar,
  Header,
  ContentPage,
  Hero,
  ServiceLinks,
  InfoCards,
  QuickLinks,
  VideoSection,
  MiscAnnouncements,
  Footer,
  QuickMenu
} from "./components/index.js";

export default function App() {
  const [page, setPage] = useState(() => findPage(window.location.hash));

  useEffect(() => {
    const onHashChange = () => setPage(findPage(window.location.hash));
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  return (
    <>
      <TopBar />
      <Header currentPage={page} />
      {page ? (
        <ContentPage page={page} />
      ) : (
        <>
          <Hero />
          <ServiceLinks />
          <InfoCards />
          <QuickLinks />
          <VideoSection />
          <MiscAnnouncements />
        </>
      )}
      <Footer />
      <QuickMenu />
    </>
  );
}

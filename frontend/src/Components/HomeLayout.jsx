import React from "react";
import Footer from "./Footer";
import Nav from "./Nav";
import Slider from "./Slider";

function HomeLayout({ children }) {
  return (
    <>
      <div className="hero_area">
        <Nav />
        <Slider />
      </div>
      {children}
      <Footer />
    </>
  );
}
export default HomeLayout;

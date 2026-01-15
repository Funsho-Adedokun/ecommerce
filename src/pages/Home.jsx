import React from "react";
import Navbar from "../components/Navbar.jsx";
import Announcement from "../components/Announcement.jsx";
import Categories from "../components/Categories.jsx";
import Slider from "../components/Slider.jsx";
import styled from "styled-components";
import Products from "../components/Products.jsx";
import Newsletter from "../components/Newsletter.jsx";
import Footer from "../components/Footer.jsx";

const ContentWrapper = styled.div`
  padding-top: 30px;
`;

const Container = styled.div`
  /* Full viewport height */
  min-height: 100vh;

  /* Gradient background from orange to yellow */
  background: white;

  /* Optional: make content scrollable if it overflows */
  overflow-x: hidden;
`;

const Home = () => {
  return (
    <Container>
      <Announcement />
      <Navbar />

      <ContentWrapper>
        <Slider />
        <Categories />
        <Products />
        <Newsletter />
      </ContentWrapper>
      <Footer />
    </Container>
  );
};

export default Home;

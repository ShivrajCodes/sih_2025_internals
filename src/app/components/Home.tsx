"use client";

import React from "react";
import styled from "styled-components";
import Button from "./Button";
import Writing from "./Writing";
import { useRouter } from "next/navigation";

const Home: React.FC = () => {
  const router = useRouter();

  return (
    <HomeWrapper>
      <div className="content">
        <Writing />

        <h2 className="georgia-text">
          VanAdhikar: AI-powered WebGIS Decision Support System
        </h2>

        <div className="button-container">
          <Button onClick={() => router.push("/atlas")}>Atlas</Button>
          <Button>Complaints</Button>
        </div>

        <p className="description">
          VanAdhikar is an AI-powered WebGIS-based Decision Support System for
          monitoring the implementation of the Forest Rights Act (FRA), 2006.
          It provides a digital, map-based platform to record and visualize
          Individual, Community, and Community Forest Resource claims. By
          integrating geospatial mapping with welfare schemes, it empowers
          policymakers and communities with real-time insights, ensuring
          transparency, accountability, and inclusive development.
        </p>
      </div>
    </HomeWrapper>
  );
};

const HomeWrapper = styled.div`
  height: 100vh;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(135deg, #a8e6cf, #ffffff);

  .content {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 30px;
    text-align: center;
    padding: 0 20px;
  }

  .georgia-text {
    font-family: Georgia, serif;
    font-size: 1.6rem;
    color: #2b2b2b;
    max-width: 700px;
    line-height: 1.4;
  }

  .button-container {
    display: flex;
    gap: 20px;
  }

  .description {
    margin-top: 20px;
    font-size: 1.1rem;
    font-family: "Arial", sans-serif;
    color: #333;
    text-align: center;
    max-width: 700px;
    line-height: 1.6;
  }
`;

export default Home;

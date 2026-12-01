
import React from "react";
import "../Styles/About.css";

const About: React.FC = () => {
  return (
    <main className="qpay-about-page">

      <div className="qpay-about-content">

        <span className="qpay-about-label">
          ABOUT QPAY
        </span>

        <h1>
          A simpler way to move
          <span> digital money.</span>
        </h1>

        <p>
          Qpay is a stablecoin payment application
          built on the Aevum testnet, the official
          testnet for QDay.io.
        </p>

        <p>
          Our goal is to make digital payments easier
          through a simple interface for deposits,
          withdrawals and transfers between registered
          users.
        </p>

        <div className="qpay-about-highlight">
          <strong>Built on Aevum Testnet</strong>
          <span>
            Powered by blockchain transactions and
            smart contract infrastructure.
          </span>
        </div>

      </div>

    </main>
  );
};

export default About;

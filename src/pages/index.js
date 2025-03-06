import React from "react";
import MainLayout from "../layout/main";

import Head from "next/head";

import "./styles.scss";

const HomePage = () => {
  return (
    <MainLayout>
      <Head>
        <title>Chat Search - Find Messages in Your Chat History</title>
        <meta
          name="description"
          content="Easily search through your WhatsApp and Instagram chat history. Upload your chat files and instantly find any message."
        />
        <meta
          name="keywords"
          content="Chat Search, WhatsApp chat search, Instagram chat search, chat archive search, search chat history, message finder, chat history tool"
        />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="author" content="Chat Search Team" />

        <meta property="og:title" content="Chat Search - Find Messages in Your Chat History" />
        <meta property="og:description" content="Upload and search through your WhatsApp and Instagram chat history effortlessly." />
        <meta property="og:url" content="https://chat-search-app.vercel.app/" />
        <meta property="og:type" content="website" />

        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />

        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            "name": "Chat Search",
            "url": "https://chat-search-app.vercel.app/",
            "description": "Upload and search through your WhatsApp and Instagram chat history effortlessly.",
            "image": "https://chat-search-app.vercel.app/og-image.jpg",
            "creator": {
              "@type": "Person",
              "name": "Chat Search Team"
            }
          })}
        </script>
      </Head>
      <section className="hero-section">
        <div className="hero-content">
          <h1>Chat Search App</h1>
          <p>
            Easily search through your chat history and find any message instantly.
          </p>
        </div>
      </section>

      <section className="how-it-works">
        <h2>How It Works</h2>
        <div className="steps-container">
          <div className="step">
            <h3>1. Select Platform</h3>
            <p>Choose whether to upload WhatsApp or Instagram chat files.</p>
          </div>
          <div className="step">
            <h3>2. Upload ZIP File</h3>
            <p>Head over to our Upload page to submit your exported chat file.</p>
          </div>
          <div className="step">
            <h3>3. Search Chats</h3>
            <p>Use our smart search to quickly locate specific messages.</p>
          </div>
          <div className="step">
            <h3>4. Manage Data</h3>
            <p>Securely store or delete your chat history at any time.</p>
          </div>
        </div>
      </section>

      <section className="features-section">
        <h2>Why Choose Us?</h2>
        <div className="feature-container">
          <div className="feature">
            <h3>🔍 Fast Search</h3>
            <p>Our optimized search engine helps you find messages quickly.</p>
          </div>
          <div className="feature">
            <h3>🔐 Secure</h3>
            <p>Your data is kept safe with robust security measures.</p>
          </div>
          <div className="feature">
            <h3>⚡ Easy to Use</h3>
            <p>Enjoy a simple, intuitive interface designed for fast performance.</p>
          </div>
        </div>
      </section>

      <section className="about-section">
        <h2>About Chat Search App</h2>
        <p>
          Chat Search App is built to help you reclaim hours lost scrolling through endless chat history. Our
          application indexes your messages efficiently so that you can search for and locate any conversation
          in seconds.
        </p>
        <p>
          Whether you’re managing personal chats or need to retrieve important information, our secure and easy-to-use
          interface makes it effortless.
        </p>
      </section>

      <section className="cta-section">
        <h2>Ready to Find Your Chats?</h2>
        <p>
          Get started by uploading your chat files. Click the button below to head over to the upload page.
        </p>
      </section>
    </MainLayout>
  );
};

export default HomePage;

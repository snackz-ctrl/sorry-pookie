import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const imgPath = path.join(__dirname, '../public/assets/aistudio/WhatsApp_Image_2026-11-28_at_11.19.45_AM-removebg-preview_2b4369f1.png');
const base64Img = fs.readFileSync(imgPath).toString('base64');
const dataUri = `data:image/png;base64,${base64Img}`;

const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>A Little Sorry, My Pookie - For Nisha</title>
  <meta name="description" content="A luxury romantic glassmorphism apology website dedicated to Nisha from her Bandar.">
  <meta property="og:title" content="A Little Sorry, My Pookie - For Nisha">
  <meta property="og:description" content="A luxury romantic glassmorphism apology website dedicated to Nisha from her Bandar.">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;1,400;1,600;1,700&family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400;1,600&family=Poppins:ital,wght@0,300;0,400;0,500;0,600;1,400&display=swap" rel="stylesheet">
  <style>
    :root {
      --bg-ivory: #F8F0E7;
      --bg-beige: #E8D5C4;
      --accent-burgundy: #762E43;
      --accent-gold: #C6A58A;
      --soft-rose: #D9A7AE;
      --glass-white: rgba(255, 255, 255, 0.42);
      --glass-border: rgba(255, 255, 255, 0.65);
      --text-dark: #3C2930;
      --text-muted: #806B70;
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    html {
      scroll-behavior: smooth;
    }

    body {
      background-color: var(--bg-ivory);
      color: var(--text-dark);
      font-family: 'Poppins', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      overflow-x: hidden;
      line-height: 1.6;
      position: relative;
    }

    /* Typography */
    h1, h2, h3, .serif-heading {
      font-family: 'Playfair Display', Georgia, serif;
      letter-spacing: -0.01em;
    }

    .romantic-italic {
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-style: italic;
    }

    /* Ambient Rose Background Glow */
    .ambient-glow {
      position: fixed;
      width: 600px;
      height: 600px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(217, 167, 174, 0.28) 0%, rgba(232, 213, 196, 0.2) 50%, rgba(248, 240, 231, 0) 70%);
      pointer-events: none;
      z-index: 0;
    }

    .glow-1 { top: -100px; left: -100px; }
    .glow-2 { bottom: 10%; right: -150px; }
    .glow-3 { top: 40%; left: 30%; width: 700px; height: 700px; opacity: 0.6; }

    /* Glassmorphism Cards */
    .glass-card {
      background: var(--glass-white);
      backdrop-filter: blur(18px);
      -webkit-backdrop-filter: blur(18px);
      border: 1px solid var(--glass-border);
      border-radius: 28px;
      box-shadow: 0 12px 36px 0 rgba(118, 46, 67, 0.08), 0 1px 3px rgba(198, 165, 138, 0.15);
      position: relative;
    }

    /* Fallback for browsers without backdrop-filter */
    @supports not (backdrop-filter: blur(18px)) {
      .glass-card {
        background: rgba(255, 255, 255, 0.92);
      }
    }

    .glass-pill {
      background: rgba(255, 255, 255, 0.75);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      border: 1px solid rgba(255, 255, 255, 0.85);
      box-shadow: 0 4px 14px rgba(118, 46, 67, 0.08);
      border-radius: 9999px;
      padding: 6px 14px;
      font-size: 0.8rem;
      font-weight: 500;
    }

    /* Buttons */
    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      font-family: 'Poppins', sans-serif;
      font-size: 1rem;
      font-weight: 500;
      padding: 14px 32px;
      border-radius: 9999px;
      cursor: pointer;
      text-decoration: none;
      transition: all 0.3s ease;
      border: none;
      outline: none;
      white-space: nowrap;
    }

    @media (max-width: 600px) {
      .btn {
        padding: 12px 20px;
        font-size: 0.86rem;
      }
      .hero-card {
        padding: 36px 20px;
      }
      .hero-title {
        font-size: 2.2rem;
      }
    }

    .btn:focus-visible {
      box-shadow: 0 0 0 3px rgba(118, 46, 67, 0.4);
    }

    .btn-burgundy {
      background: var(--accent-burgundy);
      color: #FFFFFF;
      border: 1px solid rgba(198, 165, 138, 0.4);
      box-shadow: 0 4px 18px rgba(118, 46, 67, 0.25);
    }

    .btn-burgundy:hover {
      background: #5d2233;
      transform: translateY(-2px);
      box-shadow: 0 8px 26px rgba(118, 46, 67, 0.35), 0 0 12px rgba(198, 165, 138, 0.4);
    }

    .btn-gold-outline {
      background: rgba(255, 255, 255, 0.6);
      color: var(--accent-burgundy);
      border: 1px solid var(--accent-gold);
      box-shadow: 0 4px 14px rgba(198, 165, 138, 0.15);
    }

    .btn-gold-outline:hover {
      background: rgba(255, 255, 255, 0.9);
      border-color: var(--accent-burgundy);
      transform: translateY(-2px);
    }

    /* Audio Toggle Button */
    .audio-toggle-btn {
      position: fixed;
      top: 16px;
      right: 16px;
      z-index: 100;
      background: rgba(255, 255, 255, 0.8);
      backdrop-filter: blur(12px);
      border: 1px solid rgba(255, 255, 255, 0.9);
      color: var(--accent-burgundy);
      padding: 8px 16px;
      border-radius: 9999px;
      font-size: 0.8rem;
      font-weight: 500;
      cursor: pointer;
      box-shadow: 0 4px 12px rgba(118, 46, 67, 0.1);
      display: flex;
      align-items: center;
      gap: 6px;
      transition: all 0.2s ease;
    }

    .audio-toggle-btn:hover {
      background: rgba(255, 255, 255, 0.95);
      transform: scale(1.03);
    }

    /* Container */
    .container {
      width: 100%;
      max-width: 1140px;
      margin: 0 auto;
      padding: 0 20px;
      position: relative;
      z-index: 2;
    }

    /* SECTION 1: CINEMATIC OPENING */
    .hero-section {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 60px 20px;
      text-align: center;
      position: relative;
      z-index: 2;
    }

    .hero-card {
      max-width: 680px;
      width: 100%;
      padding: 48px 36px;
      border: 2px solid rgba(255, 255, 255, 0.8);
    }

    .heart-icon-wrapper {
      width: 76px;
      height: 76px;
      border-radius: 50%;
      background: linear-gradient(135deg, #E8D5C4 0%, #F8F0E7 100%);
      border: 1px solid rgba(198, 165, 138, 0.4);
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 0 auto 24px auto;
      box-shadow: inset 0 2px 4px rgba(255,255,255,0.8), 0 4px 12px rgba(118, 46, 67, 0.12);
    }

    .glowing-heart {
      width: 38px;
      height: 38px;
      fill: var(--accent-burgundy);
      animation: pulseGlow 2.5s infinite ease-in-out;
    }

    @keyframes pulseGlow {
      0%, 100% {
        transform: scale(1);
        filter: drop-shadow(0 0 6px rgba(217, 167, 174, 0.6));
      }
      50% {
        transform: scale(1.1);
        filter: drop-shadow(0 0 16px rgba(118, 46, 67, 0.7));
      }
    }

    .hero-intro {
      font-size: 1.25rem;
      color: var(--accent-burgundy);
      margin-bottom: 8px;
    }

    .hero-title {
      font-size: 3.2rem;
      color: var(--text-dark);
      margin-bottom: 16px;
      line-height: 1.15;
    }

    .hero-title span {
      color: var(--accent-burgundy);
      font-style: italic;
    }

    .hero-subtitle {
      font-size: 1.15rem;
      color: var(--text-muted);
      max-width: 480px;
      margin: 0 auto 36px auto;
      font-weight: 300;
    }

    /* SECTION 2: THE BANDAR APOLOGY */
    .section-padding {
      padding: 90px 0;
    }

    .section-header {
      text-align: center;
      margin-bottom: 48px;
    }

    .section-kicker {
      font-size: 1.15rem;
      color: var(--accent-burgundy);
      display: block;
      margin-bottom: 6px;
    }

    .section-title {
      font-size: 2.6rem;
      color: var(--text-dark);
    }

    .gold-divider {
      width: 70px;
      height: 2px;
      background: linear-gradient(90deg, transparent, var(--accent-gold), transparent);
      margin: 16px auto 0 auto;
    }

    .apology-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 40px;
      align-items: center;
    }

    @media (min-width: 900px) {
      .apology-grid {
        grid-template-columns: 5fr 7fr;
        gap: 48px;
      }
    }

    /* Photo Frame with Floating Badges */
    .photo-container {
      position: relative;
      max-width: 340px;
      margin: 0 auto;
      width: 100%;
    }

    .photo-glow {
      position: absolute;
      inset: -15px;
      background: linear-gradient(180deg, rgba(217, 167, 174, 0.35) 0%, rgba(198, 165, 138, 0.35) 100%);
      border-radius: 40px;
      filter: blur(20px);
      z-index: 1;
    }

    .photo-frame {
      position: relative;
      z-index: 2;
      background: linear-gradient(180deg, rgba(255,255,255,0.7) 0%, rgba(255,255,255,0.45) 50%, rgba(232, 213, 196, 0.4) 100%);
      border: 2px solid rgba(255, 255, 255, 0.85);
      border-radius: 32px;
      padding: 16px;
      box-shadow: 0 16px 40px rgba(118, 46, 67, 0.1);
    }

    .photo-inner {
      width: 100%;
      aspect-ratio: 9/14;
      border-radius: 22px;
      overflow: hidden;
      background: linear-gradient(180deg, rgba(232, 213, 196, 0.3) 0%, rgba(248, 240, 231, 0.6) 100%);
      display: flex;
      align-items: flex-end;
      justify-content: center;
    }

    .photo-inner img {
      width: 100%;
      height: 100%;
      object-fit: contain;
      object-position: bottom;
      filter: drop-shadow(0 4px 10px rgba(60, 41, 48, 0.15));
      transition: transform 0.4s ease;
    }

    .photo-inner img:hover {
      transform: scale(1.02);
    }

    /* Floating Badges */
    .badge-float {
      position: absolute;
      z-index: 3;
      white-space: nowrap;
      animation: floatGentle 4s ease-in-out infinite;
      box-shadow: 0 6px 18px rgba(118, 46, 67, 0.1);
    }

    .badge-1 { top: -12px; left: -14px; animation-delay: 0s; color: var(--accent-burgundy); }
    .badge-2 { top: 24px; right: -18px; animation-delay: 1.3s; color: var(--text-dark); }
    .badge-3 { bottom: -12px; left: -10px; animation-delay: 2.6s; color: var(--accent-burgundy); }
    .badge-4 { bottom: 28px; right: -16px; animation-delay: 3.9s; color: var(--accent-burgundy); border-color: rgba(198, 165, 138, 0.6); }

    @keyframes floatGentle {
      0%, 100% { transform: translateY(0px) rotate(0deg); }
      50% { transform: translateY(-7px) rotate(1.5deg); }
    }

    .apology-text-card {
      padding: 36px 32px;
    }

    .apology-p {
      margin-bottom: 16px;
      font-size: 1.05rem;
      color: rgba(60, 41, 48, 0.9);
    }

    .apology-p.lead {
      font-size: 1.35rem;
      color: var(--accent-burgundy);
      font-weight: 500;
    }

    .apology-highlight {
      background: rgba(255, 255, 255, 0.5);
      border: 1px solid rgba(198, 165, 138, 0.4);
      border-radius: 16px;
      padding: 16px 20px;
      margin: 18px 0;
    }

    .apology-highlight p {
      margin: 0;
      color: var(--accent-burgundy);
      font-size: 1.15rem;
    }

    /* SECTION 3: A LITTLE LOVE LETTER */
    .letter-container {
      max-width: 800px;
      margin: 0 auto;
    }

    .letter-card {
      padding: 56px 44px;
      border: 2px solid rgba(198, 165, 138, 0.45);
      background: linear-gradient(180deg, rgba(255,255,255,0.65) 0%, rgba(255,255,255,0.48) 50%, rgba(248, 240, 231, 0.65) 100%);
    }

    .letter-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 1px solid rgba(198, 165, 138, 0.35);
      padding-bottom: 20px;
      margin-bottom: 28px;
    }

    .letter-salutation {
      font-size: 1.5rem;
      color: var(--text-dark);
      font-style: italic;
      margin-bottom: 20px;
    }

    .letter-body p {
      margin-bottom: 16px;
      font-size: 1.05rem;
      font-weight: 300;
      line-height: 1.7;
    }

    .letter-body p.highlight {
      font-size: 1.25rem;
      color: var(--accent-burgundy);
      font-style: italic;
      border-left: 3px solid var(--accent-burgundy);
      padding-left: 16px;
      margin: 20px 0;
    }

    .letter-footer {
      margin-top: 36px;
      padding-top: 24px;
      border-top: 1px solid rgba(198, 165, 138, 0.35);
      display: flex;
      flex-direction: column;
      gap: 20px;
    }

    @media (min-width: 600px) {
      .letter-footer {
        flex-direction: row;
        justify-content: space-between;
        align-items: flex-end;
      }
    }

    .letter-signature {
      font-size: 1.8rem;
      color: var(--accent-burgundy);
      font-weight: 500;
      margin-top: 4px;
    }

    /* SECTION 4: MY LITTLE PROMISES */
    .promises-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 24px;
    }

    @media (min-width: 768px) {
      .promises-grid {
        grid-template-columns: 1fr 1fr;
      }
    }

    .promise-card {
      padding: 32px 28px;
      border-radius: 24px;
      background: rgba(255, 255, 255, 0.45);
      border: 1px solid var(--glass-border);
      transition: all 0.35s cubic-bezier(0.16, 1, 0.3, 1);
      cursor: pointer;
      position: relative;
    }

    .promise-card:hover {
      transform: translateY(-5px);
      background: rgba(255, 255, 255, 0.65);
      border-color: var(--accent-gold);
      box-shadow: 0 16px 36px rgba(118, 46, 67, 0.12), 0 0 16px rgba(198, 165, 138, 0.25);
    }

    .promise-card-top {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 16px;
    }

    .promise-icon-box {
      width: 48px;
      height: 48px;
      border-radius: 16px;
      background: linear-gradient(135deg, rgba(232, 213, 196, 0.6) 0%, rgba(255, 255, 255, 0.8) 100%);
      border: 1px solid rgba(198, 165, 138, 0.3);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.3rem;
      transition: transform 0.3s ease;
    }

    .promise-card:hover .promise-icon-box {
      transform: scale(1.1) rotate(4deg);
    }

    .promise-num {
      font-size: 0.9rem;
      color: var(--accent-gold);
      font-weight: 600;
    }

    .promise-title {
      font-size: 1.4rem;
      color: var(--accent-burgundy);
      margin-bottom: 4px;
      font-weight: 500;
    }

    .promise-subtitle {
      font-size: 0.75rem;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: var(--text-muted);
      margin-bottom: 14px;
      font-weight: 500;
    }

    .promise-content {
      font-size: 1.05rem;
      color: var(--text-dark);
      font-weight: 300;
      line-height: 1.6;
    }

    /* SECTION 5: CUTE POOKIE INTERACTION */
    .interaction-card {
      max-width: 800px;
      margin: 0 auto;
      padding: 56px 40px;
      text-align: center;
      border: 2px solid rgba(255, 255, 255, 0.85);
      background: linear-gradient(180deg, rgba(255,255,255,0.65) 0%, rgba(255,255,255,0.48) 50%, rgba(232, 213, 196, 0.45) 100%);
    }

    .interaction-question {
      font-size: 1.85rem;
      color: var(--accent-burgundy);
      margin: 16px 0 36px 0;
    }

    .interaction-btn-group {
      display: flex;
      flex-direction: column;
      gap: 16px;
      justify-content: center;
      align-items: center;
      margin-bottom: 24px;
    }

    @media (min-width: 600px) {
      .interaction-btn-group {
        flex-direction: row;
        gap: 20px;
      }
    }

    .response-card {
      margin-top: 32px;
      padding: 28px;
      border-radius: 24px;
      background: rgba(255, 255, 255, 0.88);
      box-shadow: 0 12px 30px rgba(118, 46, 67, 0.1);
      animation: fadeIn 0.4s ease-out;
    }

    .response-card.forgiven {
      border: 2px solid var(--accent-gold);
    }

    .response-card.needs-time {
      border: 2px solid var(--soft-rose);
    }

    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(10px); }
      to { opacity: 1; transform: translateY(0); }
    }

    /* SECTION 6: FINAL ROMANTIC SECTION */
    .final-card {
      max-width: 800px;
      margin: 0 auto;
      padding: 56px 40px;
      text-align: center;
      border: 2px solid rgba(198, 165, 138, 0.45);
      background: linear-gradient(180deg, rgba(255,255,255,0.65) 0%, rgba(255,255,255,0.48) 50%, rgba(248, 240, 231, 0.75) 100%);
    }

    .final-card p {
      font-size: 1.15rem;
      color: var(--text-dark);
      font-weight: 300;
      margin-bottom: 16px;
    }

    .final-quotes {
      margin: 20px 0;
      font-size: 1.35rem;
      color: var(--accent-burgundy);
      font-style: italic;
    }

    .final-quotes p {
      margin-bottom: 6px;
      color: var(--accent-burgundy);
    }

    /* Canvas for Confetti & Particles */
    #confettiCanvas {
      position: fixed;
      top: 0;
      left: 0;
      width: 100vw;
      height: 100vh;
      pointer-events: none;
      z-index: 999;
    }

    #particlesCanvas {
      position: fixed;
      top: 0;
      left: 0;
      width: 100vw;
      height: 100vh;
      pointer-events: none;
      z-index: 1;
    }

    /* Reduced Motion */
    @media (prefers-reduced-motion: reduce) {
      *, ::before, ::after {
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
        scroll-behavior: auto !important;
      }
    }
  </style>
</head>
<body>
  <!-- Ambient rose candle glows -->
  <div class="ambient-glow glow-1" aria-hidden="true"></div>
  <div class="ambient-glow glow-2" aria-hidden="true"></div>
  <div class="ambient-glow glow-3" aria-hidden="true"></div>

  <!-- Background floating particles canvas -->
  <canvas id="particlesCanvas" aria-hidden="true"></canvas>

  <!-- Confetti canvas for celebratory heart bursts -->
  <canvas id="confettiCanvas" aria-hidden="true"></canvas>

  <!-- Discreet Luxury Audio Toggle -->
  <button id="audioToggleBtn" class="audio-toggle-btn" aria-label="Toggle romantic ambiance music">
    <span id="audioIcon">♪</span>
    <span id="audioText">Play Music</span>
  </button>

  <main>
    <!-- SECTION 1: CINEMATIC OPENING -->
    <header class="hero-section" id="hero">
      <div class="hero-card glass-card">
        <div class="heart-icon-wrapper" aria-hidden="true">
          <svg class="glowing-heart" viewBox="0 0 24 24">
            <path d="M12 21.35L10.55 20.03C5.4 15.36 2 12.28 2 8.5C2 5.42 4.42 3 7.5 3C9.24 3 10.91 3.81 12 5.09C13.09 3.81 14.76 3 16.5 3C19.58 3 22 5.42 22 8.5C22 12.28 18.6 15.36 13.45 20.04L12 21.35Z"/>
          </svg>
        </div>

        <p class="hero-intro romantic-italic">A little something made with love...</p>
        <h1 class="hero-title serif-heading">
          Hey, my <span>Pookie</span>...
        </h1>
        <p class="hero-subtitle">
          Someone's little Bandar has something to say.
        </p>

        <div>
          <button id="openSurpriseBtn" class="btn btn-burgundy" type="button">
            <span>Open your little surprise ♡</span>
          </button>
        </div>
      </div>
    </header>

    <!-- SECTION 2: THE BANDAR APOLOGY -->
    <section class="section-padding" id="bandar-apology">
      <div class="container">
        <div class="section-header">
          <span class="section-kicker romantic-italic">A sincere apology from the bottom of my heart</span>
          <h2 class="section-title serif-heading">Your Bandar is Sorry...</h2>
          <div class="gold-divider" aria-hidden="true"></div>
        </div>

        <div class="apology-grid">
          <!-- Left Column: Boyfriend's Photo holding ears with floating labels -->
          <div class="photo-container">
            <div class="photo-glow" aria-hidden="true"></div>
            <div class="photo-frame">
              <div class="photo-inner">
                <img
                  id="bandarPhoto"
                  src="${dataUri}"
                  alt="Bandar holding his ears and saying sorry to Nisha"
                />
              </div>

              <!-- Cute playful floating labels -->
              <div class="glass-pill badge-float badge-1">
                <span>Your guilty Bandar 🐒</span>
              </div>
              <div class="glass-pill badge-float badge-2">
                <span>Pookie's certified idiot</span>
              </div>
              <div class="glass-pill badge-float badge-3">
                <span>Currently regretting everything</span>
              </div>
              <div class="glass-pill badge-float badge-4">
                <span>Please forgive this cute fool</span>
              </div>
            </div>
          </div>

          <!-- Right Column: Heartfelt Apology Message -->
          <div class="glass-card apology-text-card">
            <p class="apology-p lead serif-heading">Okay, my Pookie...</p>
            <p class="apology-p">
              I know I've been busy with work lately, and because of that, I haven't been able to talk to you properly or give you the time you deserve.
            </p>
            <p class="apology-p">
              I know that made you upset, and honestly, I feel really bad about it.
            </p>
            <div class="apology-highlight">
              <p class="serif-heading italic">"You never deserved to feel ignored or less important."</p>
              <p class="romantic-italic" style="font-size: 1.25rem; font-weight: 600; margin-top: 4px;">
                I'm genuinely sorry, Nisha.
              </p>
            </div>
            <p class="apology-p">
              I miss our conversations, your little stories, your cute reactions, and all those moments when we talk about absolutely nothing but somehow make everything feel special.
            </p>
            <p class="apology-p" style="color: var(--accent-burgundy); font-weight: 500; margin-top: 14px; padding-top: 12px; border-top: 1px solid rgba(198, 165, 138, 0.3);">
              I love you, and I never want my busy days to make you question how much you mean to me.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 3: A LITTLE LOVE LETTER -->
    <section class="section-padding" id="love-letter">
      <div class="container letter-container">
        <div class="letter-card glass-card">
          <div class="letter-header">
            <div>
              <span class="romantic-italic" style="color: var(--accent-burgundy); font-size: 0.95rem; letter-spacing: 0.05em; text-transform: uppercase;">
                From Bandar to Nisha
              </span>
              <p style="font-size: 0.75rem; color: var(--text-muted); margin: 0;">A Digital Love Letter</p>
            </div>
            <div style="color: var(--accent-gold); font-size: 1.1rem;" aria-hidden="true">
              ✨ ❤️
            </div>
          </div>

          <h2 class="serif-heading" style="font-size: 2.2rem; color: var(--accent-burgundy); margin-bottom: 24px; font-weight: 500;">
            A little letter for my favorite girl...
          </h2>

          <p class="letter-salutation serif-heading">Dear Nisha,</p>

          <div class="letter-body">
            <p>Sometimes I get so caught up in my responsibilities that I forget to slow down and give the people I love the attention they deserve.</p>
            <p>And I'm sorry that you had to feel that way.</p>
            <p>I know that a little conversation, a few minutes of my time, or simply being present can mean so much.</p>
            <p class="highlight">
              You deserve those little moments. You deserve to feel loved, heard, and appreciated.
            </p>
            <p>I don't want to be someone who only says he loves you. I want to show you that love through my actions, through the time I make for you, and through the little things that make you smile.</p>
            <p>I cannot promise that every day will be perfectly free or that work will never get busy.</p>
            <p>But I can promise to communicate better, make more intentional time for us, and never take your feelings for granted.</p>
            <p>You are not asking for too much by wanting my time.</p>
            <p style="color: var(--accent-burgundy); font-weight: 500;">And I'm sorry for making you feel otherwise.</p>
          </div>

          <div class="letter-footer">
            <div>
              <p class="romantic-italic" style="font-size: 1.2rem; color: var(--text-muted); margin: 0;">With all my love,</p>
              <p class="letter-signature serif-heading">Your Bandar ❤️</p>
            </div>
            <button id="readPromiseBtn" class="btn btn-burgundy" type="button">
              <span>Read my little promise ♡</span>
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 4: MY LITTLE PROMISES -->
    <section class="section-padding" id="my-promises">
      <div class="container">
        <div class="section-header">
          <span class="section-kicker romantic-italic">Intentions backed by action</span>
          <h2 class="section-title serif-heading">My Little Promises</h2>
          <p style="color: var(--text-muted); font-size: 1.05rem; max-width: 560px; margin: 12px auto 0 auto;">
            Words are meaningful, but keeping them is what truly counts. Here is what your Bandar promises to you:
          </p>
          <div class="gold-divider" aria-hidden="true"></div>
        </div>

        <div class="promises-grid">
          <!-- Card 1 -->
          <div class="promise-card" tabindex="0" role="button" aria-label="Promise 1: More Little Moments">
            <div class="promise-card-top">
              <div class="promise-icon-box" aria-hidden="true">⏰</div>
              <span class="promise-num romantic-italic">01</span>
            </div>
            <h3 class="promise-title serif-heading">More Little Moments</h3>
            <p class="promise-subtitle">Intentional quality time</p>
            <p class="promise-content">
              "I'll make more intentional time for our conversations, even on my busiest days."
            </p>
          </div>

          <!-- Card 2 -->
          <div class="promise-card" tabindex="0" role="button" aria-label="Promise 2: Better Communication">
            <div class="promise-card-top">
              <div class="promise-icon-box" aria-hidden="true">💌</div>
              <span class="promise-num romantic-italic">02</span>
            </div>
            <h3 class="promise-title serif-heading">Better Communication</h3>
            <p class="promise-subtitle">Never leaving you wondering</p>
            <p class="promise-content">
              "If I'm occupied, I'll try to let you know instead of leaving you wondering."
            </p>
          </div>

          <!-- Card 3 -->
          <div class="promise-card" tabindex="0" role="button" aria-label="Promise 3: Your Feelings Matter">
            <div class="promise-card-top">
              <div class="promise-icon-box" aria-hidden="true">🤍</div>
              <span class="promise-num romantic-italic">03</span>
            </div>
            <h3 class="promise-title serif-heading">Your Feelings Matter</h3>
            <p class="promise-subtitle">Deep listening and validation</p>
            <p class="promise-content">
              "I'll listen to you properly and never make you feel silly for wanting my attention."
            </p>
          </div>

          <!-- Card 4 -->
          <div class="promise-card" tabindex="0" role="button" aria-label="Promise 4: More Love, Less Distance">
            <div class="promise-card-top">
              <div class="promise-icon-box" aria-hidden="true">✨</div>
              <span class="promise-num romantic-italic">04</span>
            </div>
            <h3 class="promise-title serif-heading">More Love, Less Distance</h3>
            <p class="promise-subtitle">Special everyday memories</p>
            <p class="promise-content">
              "I want us to keep creating those tiny moments that make our relationship special."
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 5: CUTE POOKIE INTERACTION -->
    <section class="section-padding" id="pookie-question">
      <div class="container">
        <div class="interaction-card glass-card">
          <div class="glass-pill" style="display: inline-block; margin-bottom: 20px; color: var(--accent-burgundy);">
            🐒 A moment of truth for your Bandar
          </div>

          <h2 class="serif-heading" style="font-size: 2.6rem; color: var(--text-dark); margin-bottom: 8px;">
            Okay, Pookie... one tiny question.
          </h2>

          <p class="interaction-question romantic-italic">
            "Can your Bandar get a little forgiveness?"
          </p>

          <div class="interaction-btn-group">
            <button id="forgiveBtn" class="btn btn-burgundy" type="button">
              <span>Okay, my Bandar ♡</span>
            </button>
            <button id="notYetBtn" class="btn btn-gold-outline" type="button">
              <span>Not yet, you silly monkey</span>
            </button>
          </div>

          <!-- Dynamic responses inserted here -->
          <div id="interactionFeedback"></div>
        </div>
      </div>
    </section>

    <!-- SECTION 6: FINAL ROMANTIC SECTION -->
    <footer class="section-padding" id="final-section" style="padding-bottom: 110px;">
      <div class="container">
        <div class="final-card glass-card">
          <div class="heart-icon-wrapper" style="width: 64px; height: 64px; margin-bottom: 20px;" aria-hidden="true">
            <span style="font-size: 1.8rem; color: var(--accent-gold);">❤️</span>
          </div>

          <h2 class="serif-heading" style="font-size: 2.4rem; color: var(--accent-burgundy); margin-bottom: 24px;">
            One last thing, my favorite girl...
          </h2>

          <p>Work may keep me busy sometimes, but I never want you to feel like you have to compete with it for my attention.</p>

          <div class="final-quotes serif-heading">
            <p>"You are my Pookie."</p>
            <p>"You are my favorite notification."</p>
            <p>"You are the girl I want to tell my little stories to."</p>
          </div>

          <p>And I’m the Bandar who loves you more than he can explain.</p>

          <p class="romantic-italic" style="font-size: 1.8rem; color: var(--accent-burgundy); font-weight: 600; margin-top: 16px;">
            I'm sorry, Nisha.
          </p>

          <p class="serif-heading" style="font-size: 1.5rem; color: var(--accent-burgundy); margin-top: 8px;">
            I love you. Always. ❤️
          </p>

          <div style="margin-top: 36px;">
            <button id="sendLoveBtn" class="btn btn-burgundy" type="button">
              <span>Send a little love back ♡</span>
            </button>
          </div>

          <div id="loveSentFeedback" style="margin-top: 24px;"></div>

          <div style="margin-top: 48px; padding-top: 24px; border-top: 1px solid rgba(198, 165, 138, 0.35); font-size: 0.85rem; color: var(--text-muted);">
            Dedicated to Nisha, forever her Bandar’s Pookie ❤️
          </div>
        </div>
      </div>
    </footer>
  </main>

  <script>
    // --- 1. Audio Ambiance Synthesizer (Pure Web Audio API) ---
    class RomanticAudio {
      constructor() {
        this.ctx = null;
        this.isPlaying = false;
        this.timer = null;
        this.noteIndex = 0;
        this.melody = [329.63, 415.30, 493.88, 659.25, 554.37, 493.88, 415.30, 369.99, 329.63, 440.00, 554.37, 659.25, 622.25, 493.88, 415.30, 329.63];
      }

      init() {
        if (!this.ctx) {
          const AudioContextClass = window.AudioContext || window.webkitAudioContext;
          this.ctx = new AudioContextClass();
        }
        if (this.ctx.state === 'suspended') {
          this.ctx.resume();
        }
      }

      toggle() {
        this.init();
        if (this.isPlaying) {
          this.stop();
        } else {
          this.start();
        }
        return this.isPlaying;
      }

      start() {
        this.isPlaying = true;
        this.playNext();
      }

      stop() {
        this.isPlaying = false;
        if (this.timer) clearTimeout(this.timer);
      }

      playNext() {
        if (!this.isPlaying || !this.ctx) return;
        const freq = this.melody[this.noteIndex % this.melody.length];
        this.playTone(freq, 0.7);
        this.noteIndex++;
        this.timer = setTimeout(() => this.playNext(), 800);
      }

      playTone(freq, duration) {
        if (!this.ctx) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.exponentialRampToValueAtTime(0.06, now + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + duration + 0.05);
      }

      playChime() {
        this.init();
        if (!this.ctx) return;
        const now = this.ctx.currentTime;
        [523.25, 659.25, 783.99, 1046.50].forEach((freq, i) => {
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, now + i * 0.05);
          gain.gain.setValueAtTime(0.001, now + i * 0.05);
          gain.gain.exponentialRampToValueAtTime(0.05, now + i * 0.05 + 0.02);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.05 + 0.5);
          osc.connect(gain);
          gain.connect(this.ctx.destination);
          osc.start(now + i * 0.05);
          osc.stop(now + i * 0.05 + 0.55);
        });
      }
    }

    const audioCtrl = new RomanticAudio();
    const audioBtn = document.getElementById('audioToggleBtn');
    const audioText = document.getElementById('audioText');
    const audioIcon = document.getElementById('audioIcon');

    audioBtn.addEventListener('click', () => {
      const playing = audioCtrl.toggle();
      audioText.textContent = playing ? 'Music Playing' : 'Play Music';
      audioIcon.textContent = playing ? '♫' : '♪';
    });

    // --- 2. Ambient Particles Canvas (Floating Hearts & Rose Petals) ---
    const partCanvas = document.getElementById('particlesCanvas');
    const partCtx = partCanvas.getContext('2d');
    let particles = [];

    function resizeCanvas() {
      partCanvas.width = window.innerWidth;
      partCanvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    function initParticles() {
      particles = [];
      const count = Math.min(22, Math.floor(window.innerWidth / 50));
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * partCanvas.width,
          y: Math.random() * partCanvas.height,
          size: Math.random() * 10 + 8,
          speedY: Math.random() * 0.5 + 0.3,
          speedX: Math.sin(i) * 0.3,
          rotation: Math.random() * Math.PI * 2,
          rotSpeed: (Math.random() - 0.5) * 0.02,
          type: i % 2 === 0 ? 'heart' : 'petal',
          opacity: Math.random() * 0.3 + 0.2
        });
      }
    }
    initParticles();

    function drawParticles() {
      partCtx.clearRect(0, 0, partCanvas.width, partCanvas.height);
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      for (let p of particles) {
        if (!reducedMotion) {
          p.y -= p.speedY;
          p.x += Math.sin(p.y * 0.01) * 0.3;
          p.rotation += p.rotSpeed;
          if (p.y < -20) {
            p.y = partCanvas.height + 20;
            p.x = Math.random() * partCanvas.width;
          }
        }

        partCtx.save();
        partCtx.translate(p.x, p.y);
        partCtx.rotate(p.rotation);
        partCtx.globalAlpha = p.opacity;

        if (p.type === 'heart') {
          partCtx.fillStyle = '#D9A7AE';
          partCtx.beginPath();
          const s = p.size / 15;
          partCtx.moveTo(0, 0);
          partCtx.bezierCurveTo(-10 * s, -10 * s, -20 * s, 5 * s, 0, 20 * s);
          partCtx.bezierCurveTo(20 * s, 5 * s, 10 * s, -10 * s, 0, 0);
          partCtx.fill();
        } else {
          partCtx.fillStyle = '#E8D5C4';
          partCtx.strokeStyle = '#C6A58A';
          partCtx.lineWidth = 0.5;
          partCtx.beginPath();
          partCtx.ellipse(0, 0, p.size * 0.8, p.size * 0.4, Math.PI / 4, 0, Math.PI * 2);
          partCtx.fill();
          partCtx.stroke();
        }
        partCtx.restore();
      }
      requestAnimationFrame(drawParticles);
    }
    drawParticles();

    // --- 3. Confetti Cannon (Self-contained Canvas Heart Fireworks) ---
    const confCanvas = document.getElementById('confettiCanvas');
    const confCtx = confCanvas.getContext('2d');
    let confettiPieces = [];

    function resizeConfetti() {
      confCanvas.width = window.innerWidth;
      confCanvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resizeConfetti);
    resizeConfetti();

    function triggerCelebration() {
      audioCtrl.playChime();
      const count = 60;
      const colors = ['#762E43', '#D9A7AE', '#C6A58A', '#F8F0E7', '#FFFFFF'];
      for (let i = 0; i < count; i++) {
        confettiPieces.push({
          x: window.innerWidth * 0.5 + (Math.random() - 0.5) * 80,
          y: window.innerHeight * 0.65,
          vx: (Math.random() - 0.5) * 12,
          vy: -(Math.random() * 12 + 6),
          size: Math.random() * 8 + 6,
          color: colors[Math.floor(Math.random() * colors.length)],
          rotation: Math.random() * Math.PI * 2,
          rotSpeed: (Math.random() - 0.5) * 0.2,
          life: 1,
          decay: Math.random() * 0.015 + 0.01
        });
      }
    }

    function updateConfetti() {
      confCtx.clearRect(0, 0, confCanvas.width, confCanvas.height);
      for (let i = confettiPieces.length - 1; i >= 0; i--) {
        const c = confettiPieces[i];
        c.x += c.vx;
        c.y += c.vy;
        c.vy += 0.35; // gravity
        c.rotation += c.rotSpeed;
        c.life -= c.decay;

        if (c.life <= 0) {
          confettiPieces.splice(i, 1);
          continue;
        }

        confCtx.save();
        confCtx.translate(c.x, c.y);
        confCtx.rotate(c.rotation);
        confCtx.globalAlpha = c.life;
        confCtx.fillStyle = c.color;

        // Draw little heart
        const s = c.size / 15;
        confCtx.beginPath();
        confCtx.moveTo(0, 0);
        confCtx.bezierCurveTo(-10 * s, -10 * s, -20 * s, 5 * s, 0, 20 * s);
        confCtx.bezierCurveTo(20 * s, 5 * s, 10 * s, -10 * s, 0, 0);
        confCtx.fill();
        confCtx.restore();
      }
      requestAnimationFrame(updateConfetti);
    }
    updateConfetti();

    // --- 4. Navigation & Interaction Handlers ---
    const openSurpriseBtn = document.getElementById('openSurpriseBtn');
    openSurpriseBtn.addEventListener('click', () => {
      audioCtrl.playChime();
      document.getElementById('bandar-apology').scrollIntoView({ behavior: 'smooth' });
    });

    const readPromiseBtn = document.getElementById('readPromiseBtn');
    readPromiseBtn.addEventListener('click', () => {
      audioCtrl.playChime();
      document.getElementById('my-promises').scrollIntoView({ behavior: 'smooth' });
    });

    // Promise cards tap feedback
    document.querySelectorAll('.promise-card').forEach((card) => {
      card.addEventListener('click', () => {
        audioCtrl.playChime();
        card.style.transform = 'translateY(-6px) scale(1.01)';
        setTimeout(() => {
          card.style.transform = '';
        }, 300);
      });
    });

    // SECTION 5: Forgiveness Handlers
    const forgiveBtn = document.getElementById('forgiveBtn');
    const notYetBtn = document.getElementById('notYetBtn');
    const feedbackDiv = document.getElementById('interactionFeedback');

    forgiveBtn.addEventListener('click', () => {
      triggerCelebration();
      feedbackDiv.innerHTML = \`
        <div class="response-card forgiven">
          <div style="font-size: 1.8rem; margin-bottom: 8px;">✨ ❤️ ✨</div>
          <h3 class="serif-heading" style="color: var(--accent-burgundy); font-size: 1.6rem; margin-bottom: 8px;">
            YAYYY! My Pookie still loves her Bandar.
          </h3>
          <p style="font-size: 1.1rem; color: var(--text-dark); margin-bottom: 10px;">
            I promise to do better, sweetheart.
          </p>
          <p class="romantic-italic" style="font-size: 1.25rem; color: var(--accent-burgundy); font-weight: 600;">
            Sending you the biggest virtual hug and a million tiny kisses. ❤️
          </p>
        </div>
      \`;
    });

    notYetBtn.addEventListener('click', () => {
      audioCtrl.init();
      feedbackDiv.innerHTML = \`
        <div class="response-card needs-time">
          <div style="font-size: 1.6rem; margin-bottom: 8px;">🐒 🤍</div>
          <h3 class="serif-heading" style="color: var(--accent-burgundy); font-size: 1.5rem; margin-bottom: 8px;">
            That's okay, Pookie.
          </h3>
          <p style="font-size: 1.05rem; color: var(--text-dark); margin-bottom: 10px;">
            Your Bandar understands.
          </p>
          <p class="romantic-italic" style="font-size: 1.15rem; color: var(--text-muted);">
            Take all the time you need. I'm still here, loving you and trying to make things better.
          </p>
        </div>
      \`;
    });

    // SECTION 6: Send Love Back
    const sendLoveBtn = document.getElementById('sendLoveBtn');
    const loveSentFeedback = document.getElementById('loveSentFeedback');

    sendLoveBtn.addEventListener('click', () => {
      triggerCelebration();
      loveSentFeedback.innerHTML = \`
        <div class="glass-pill" style="display: inline-block; padding: 12px 24px; font-size: 1.1rem; color: var(--accent-burgundy); border-color: var(--accent-gold); box-shadow: 0 8px 24px rgba(118,46,67,0.15);">
          ❤️ Your love has reached your Bandar's heart.
        </div>
      \`;
    });
  </script>
</body>
</html>
`;

// Write to /nisha-sorry.html and /public/nisha-sorry.html
fs.writeFileSync(path.join(__dirname, '../nisha-sorry.html'), htmlContent, 'utf8');
fs.writeFileSync(path.join(__dirname, '../public/nisha-sorry.html'), htmlContent, 'utf8');
console.log('Successfully generated nisha-sorry.html and public/nisha-sorry.html');

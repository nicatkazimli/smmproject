import React, { useState, useEffect } from 'react';
import { motion, useAnimation, AnimatePresence } from 'framer-motion';
import { RotateCw, TrendingUp } from 'lucide-react';
import './Portfolio.css';

const Portfolio = () => {
  const [componentLoading, setComponentLoading] = useState(true);
  const [isSpinning, setIsSpinning] = useState(false);
  const [winnerIndex, setWinnerIndex] = useState(null);
  const [rotation, setRotation] = useState(0);
  const [countdown, setCountdown] = useState(null);
  const controls = useAnimation();

  const projects = [
    { id: 1, img: "/cosme.png", brand: "AURORA COSMETICS", results: "+240% Engagement Rate", tag: "Beauty & Lifestyle", description: "Elevated brand perception through refined visual storytelling and strategic influencer collaborations." },
    { id: 2, img: "/iron.png", brand: "IRON PULSE GYM", results: "1.2M Reels Views", tag: "Health & Fitness", description: "Drove a 45% increase in memberships by leveraging high-impact viral Reels content." },
    { id: 3, img: "/sky.png", brand: "SKYLINE RESIDENCE", results: "350+ Qualified Leads", tag: "Real Estate", description: "Delivered a consistent flow of high-intent leads through precision-targeted Meta Ads campaigns." },
    { id: 4, img: "/gourmet.png", brand: "MESA GOURMET", results: "+80% Table Bookings", tag: "Food & Beverage", description: "Accelerated brand visibility and reservations through compelling user-generated content strategies." },
    { id: 5, img: "/cyber.png", brand: "CYBER SECURE", results: "15k Organic Followers", tag: "Tech & SaaS", description: "Positioned the brand as an industry authority via expert-led content and LinkedIn growth strategy." },
    { id: 6, img: "/nova.png", brand: "NOVA WEAR", results: "ROI 4.5x on TikTok Ads", tag: "E-commerce", description: "Maximized revenue performance through TikTok Shop integration and trend-driven campaign execution." }
  ];

  // Komponent yüklənəndə cəmi 2 saniyəlik lokal loading
  useEffect(() => {
    const timer = setTimeout(() => setComponentLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    let timer;
    if (countdown !== null && countdown > 0) {
      timer = setTimeout(() => setCountdown(countdown - 1), 1000);
    } else if (countdown === 0) {
      setWinnerIndex(null);
      setCountdown(null);
    }
    return () => clearTimeout(timer);
  }, [countdown]);

  const spinRoulette = async () => {
    if (isSpinning) return;
    setIsSpinning(true);
    setWinnerIndex(null);
    setCountdown(null);

    const randomIndex = Math.floor(Math.random() * projects.length);
    const itemDegree = 360 / projects.length;
    const newRotation = rotation + (360 * 5) + (randomIndex * itemDegree);
    
    await controls.start({
      rotate: -newRotation,
      transition: { duration: 4, ease: [0.2, 0, 0.1, 1] }
    });

    const actualWinnerIndex = Math.round((newRotation % 360) / itemDegree) % projects.length;
    setRotation(newRotation);
    setIsSpinning(false);
    setWinnerIndex(actualWinnerIndex);
    setCountdown(5);
  };

  return (
    <section id='portfolio' className="portfolio-section">
      <AnimatePresence mode="wait">
        {componentLoading ? (
          /* LOKAL LOADING - Sadece bu section-un daxilinde görünüre */
          <motion.div 
            key="section-loader"
            className="local-dragon-loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, filter: "blur(15px)", scale: 0.9 }}
            transition={{ duration: 0.6 }}
          >
            <div className="loader-orbit-box">
              <div className="inner-glow"></div>
              <div className="ring r1"></div>
              <div className="ring r2"></div>
              <div className="ring r3"></div>
              <p className="loading-tag">ANALYZING PORTFOLIO...</p>
            </div>
          </motion.div>
        ) : (
          /* ƏSAS KONTENT - Loading bitəndən sonra gəlir */
          <motion.div 
            key="portfolio-content"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="section-inner-wrapper"
          >
            <div className="portfolio-premium-header">
              <motion.div className="header-content">
                <h2 className="premium-title">My Work</h2>
                <div className="title-underline">
                  <div className="line-glow"></div>
                </div>
              </motion.div>
            </div>

            <div className="roulette-container">
              <div className="premium-pointer"><div className="pointer-tip"></div></div>

              <motion.div className="main-roulette-wheel" animate={controls} initial={{ rotate: 0 }}>
                {projects.map((item, index) => {
                  const itemAngle = (360 / projects.length) * index;
                  const isWinner = winnerIndex === index;
                  return (
                    <div 
                      key={item.id} 
                      className={`project-slot ${isWinner ? 'is-winner' : ''}`}
                      style={{ 
                        transform: `rotate(${itemAngle}deg) translateY(-360px)`,
                        "--fix-rotate": `${itemAngle - rotation}deg` 
                      }}
                    >
                      <div className="slot-card">
                        <div className="card-image">
                          <img src={item.img} alt={item.brand} />
                          <div className="card-tag">{item.tag}</div>
                        </div>
                        
                        <div className="card-content">
                          <h3 className="brand-name">{item.brand}</h3>
                          <div className="result-box">
                            <TrendingUp size={14} />
                            <span>{item.results}</span>
                          </div>
                          {isWinner && (
                            <motion.p className="project-desc">
                              {item.description}
                            </motion.p>
                          )}
                        </div>

                        {isWinner && countdown !== null && (
                          <div className="timer-badge">{countdown}s</div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </motion.div>

              <button 
                className={`spin-trigger ${isSpinning ? 'spinning' : ''} ${winnerIndex !== null ? 'hide-btn' : ''}`} 
                onClick={spinRoulette} 
              >
                <div className="btn-inner">{isSpinning ? <RotateCw className="spin-icon" /> : "SPIN"}</div>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Portfolio;
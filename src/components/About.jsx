import React, { useState, useEffect, Suspense, lazy } from 'react';
import { ChevronDown, Share2, Target, Zap, Layout, BarChart3, Smartphone } from 'lucide-react';
import './About.css';

const LazyContent = lazy(() => import('./AccordionContent'));

const About = () => {
  const [activeAccordion, setActiveAccordion] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // About-a hər dəfə girəndə 1.2 saniyəlik loading
    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  const toggleAccordion = (index) => {
    setActiveAccordion(activeAccordion === index ? null : index);
  };

  const techStack = [
    { icon: <Share2 size={24} />, title: "Meta Ads", info: "High ROI campaign management." },
    { icon: <Smartphone size={24} />, title: "TikTok Ads", info: "Viral hooks and creative strategy." },
    { icon: <Zap size={24} />, title: "CapCut Pro", info: "Advanced dynamic video editing." },
    { icon: <Layout size={24} />, title: "Canva Pro", info: "Premium visual design & identity." },
    { icon: <BarChart3 size={24} />, title: "Analytics", info: "Precision growth data tracking." },
    { icon: <Target size={24} />, title: "SEO", info: "Algorithmic search dominance." }
  ];

  return (
    <section id="about" className="about-section">
      {/* LOCAL PREMIUM LOADER */}
      {loading && (
        <div className="premium-luxury-loader">
          <div className="loader-visual-wrapper">
            <div className="glimmer-line"></div>
            <div className="brand-reveal-box">
              <h1 className="reveal-text">NAILA ABUZAROVA</h1>
            </div>
            <div className="loading-subtext">
              <span>STRATEGIC DIGITAL ARTISTRY</span>
              <div className="minimal-progress"></div>
            </div>
          </div>
        </div>
      )}

      {/* CONTENT WITH ENTRANCE ANIMATIONS */}
      <div className={`container ${!loading ? 'content-ready' : 'content-hidden'}`}>
        <div className="main-title-wrapper">
          <h2 className="massive-title">About Me</h2>
        </div>

        <div className="bento-grid">
          <div className="bento-item bio-card fade-in-top">
            <span className="card-tag">Experience & Vision</span>
            <h3>Senior SMM Strategist</h3>
            <p className="large-text">
              I am Naila Abuzarova, a Senior SMM Strategist with over 4 years of hands-on 
  experience in the digital landscape. I don’t just manage social accounts; 
  I architect high-performance sales funnels that transform passive followers 
  into loyal customers. By blending data-driven marketing with creative 
  storytelling, I help brands dominate their niche, scale their organic reach, 
  and maximize ROI through precision-targeted digital strategies.
            </p>
          </div>

          <div className="bento-item accordion-card fade-in-right">
            <span className="card-tag">Strategic Workflow</span>
            <div className="accordion-container">
              {[
                { title: "Market Analysis", content: "Deep diving into competitor strategies.", icon: <Target size={20}/> },
                { title: "Creative Direction", content: "Crafting visual stories.", icon: <Layout size={20}/> },
                { title: "Performance Scaling", content: "Optimizing ad spend and reach.", icon: <BarChart3 size={20}/> }
              ].map((item, index) => (
                <div key={index} className={`accordion-item ${activeAccordion === index ? 'active' : ''}`} onClick={() => toggleAccordion(index)}>
                  <div className="accordion-header">
                    <div className="acc-left">
                      <span className="acc-icon">{item.icon}</span>
                      <h5>{item.title}</h5>
                    </div>
                    <ChevronDown className={`arrow-icon ${activeAccordion === index ? 'rotate' : ''}`} />
                  </div>
                  <div className="accordion-content">
                    {activeAccordion === index && (
                      <Suspense fallback={<div className="mini-loader">Optimizing...</div>}>
                        <div className="accordion-inner-wrapper">
                           <LazyContent content={item.content} />
                        </div>
                      </Suspense>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bento-item tech-card fade-in-left">
            <span className="card-tag">Digital Platform</span>
            <div className="tech-grid">
              {techStack.map((tech, i) => (
                <div key={i} className="tech-box">
                  <div className="tech-main">{tech.icon}<span>{tech.title}</span></div>
                  <div className="tech-details"><p>{tech.info}</p></div>
                </div>
              ))}
            </div>
          </div>

          <div className="bento-item impact-card fade-in-bottom">
            <div className="impact-centered-wrapper">
              <div className="impact-header-center">
                <div className="pulse-dot"></div>
                <span className="card-tag">Live Metrics</span>
              </div>
              <div className="impact-main-center">
                <h4>85%</h4>
                <p>Growth Velocity</p>
              </div>
              <div className="growth-bars-center">
                {[...Array(5)].map((_, i) => <div key={i} className="bar"></div>)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
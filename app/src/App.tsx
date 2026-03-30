import { useEffect, useRef, useLayoutEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './App.css';
import {
  navigationConfig,
  heroConfig,
  manifestoConfig,
  productSpotlightConfig,
  textureConfig,
  qualityAssuranceConfig,
  shadeRangeConfig,
  finalStatementConfig,
  contactConfig,
  searchConfig,
  brandsSectionConfig,
  companyProfileConfig,
  icImagesConfig,
} from './config';
import ICImageGallery from './components/ICImageGallery';

gsap.registerPlugin(ScrollTrigger);

// SEO Meta Component for each page section
const SEOMeta = () => {
  return (
    <>
      {/* Structured Data for Search Engines */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebSite",
              "@id": "https://ryuken-trading.com/#website",
              "url": "https://ryuken-trading.com",
              "name": "上海龙研贸易有限公司",
              "description": "专业电子元器件分销商，专注于集成电路与连接器",
              "potentialAction": [{
                "@type": "SearchAction",
                "target": {
                  "@type": "EntryPoint",
                  "urlTemplate": "https://ryuken-trading.com/#search?q={search_term_string}"
                },
                "query-input": "required name=search_term_string"
              }],
              "inLanguage": "zh-CN"
            },
            {
              "@type": "Organization",
              "@id": "https://ryuken-trading.com/#organization",
              "name": "上海龙研贸易有限公司",
              "alternateName": "SHANGHAI RYUKEN TRADING CO.,LTD",
              "url": "https://ryuken-trading.com",
              "logo": "https://ryuken-trading.com/images/logo.png",
              "sameAs": [
                "https://www.linkedin.com/company/ryuken-trading",
                "https://twitter.com/ryuken_trading"
              ]
            },
            {
              "@type": "WebPage",
              "@id": "https://ryuken-trading.com/#webpage",
              "url": "https://ryuken-trading.com",
              "inLanguage": "zh-CN",
              "name": "上海龙研贸易有限公司 | 专业电子元器件分销商",
              "isPartOf": {"@id": "https://ryuken-trading.com/#website"},
              "about": {"@id": "https://ryuken-trading.com/#organization"},
              "description": "专业电子元器件分销商，专注于集成电路（芯片）与连接器领域"
            }
          ]
        })}
      </script>
      
      {/* Breadcrumb Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "首页",
              "item": "https://ryuken-trading.com/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "关于我们",
              "item": "https://ryuken-trading.com/#company-profile"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": "产品搜索",
              "item": "https://ryuken-trading.com/#search"
            },
            {
              "@type": "ListItem",
              "position": 4,
              "name": "合作品牌",
              "item": "https://ryuken-trading.com/#brands"
            },
            {
              "@type": "ListItem",
              "position": 5,
              "name": "热门产品",
              "item": "https://ryuken-trading.com/#shop"
            },
            {
              "@type": "ListItem",
              "position": 6,
              "name": "品质保证",
              "item": "https://ryuken-trading.com/#quality-assurance"
            },
            {
              "@type": "ListItem",
              "position": 7,
              "name": "联系我们",
              "item": "https://ryuken-trading.com/#contact"
            }
          ]
        })}
      </script>
    </>
  );
};

// Navigation Component
const Navigation = () => {
  if (!navigationConfig.logo) return null;

  // 处理LOGO点击回到主页
  const handleLogoClick = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <nav className="nav-fixed">
      <div 
        className="nav-logo cursor-pointer hover:opacity-80 transition-opacity"
        onClick={handleLogoClick}
        title="点击回到首页"
      >
        {navigationConfig.logo}
      </div>
      {navigationConfig.links.length > 0 && (
        <div className="nav-links">
          {navigationConfig.links.map((link, index) => (
            <a key={index} href={link.href} className="nav-link">
              {link.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};

// Grain Overlay
const GrainOverlay = () => <div className="grain-overlay" />;

// Hero Section - Collage with Title
const HeroSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const tilesRef = useRef<HTMLDivElement[]>([]);
  const imageSlicesRef = useRef<HTMLImageElement[]>([]);
  const textTilesRef = useRef<HTMLDivElement[]>([]);
  const accentTilesRef = useRef<HTMLDivElement[]>([]);

  // 处理浏览产品按钮点击
  const handleBrowseProductsClick = () => {
    const shopSection = document.getElementById('shop');
    if (shopSection) {
      // 平滑滚动到热门产品区域
      shopSection.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Initial load animation
      const loadTl = gsap.timeline({ delay: 0.3 });

      // Tiles background wipe
      loadTl.fromTo(
        tilesRef.current,
        { scaleY: 0, opacity: 0 },
        {
          scaleY: 1,
          opacity: 1,
          duration: 0.9,
          ease: 'power2.out',
          stagger: { amount: 0.6, from: 'start' },
        }
      );

      // Image slices reveal
      loadTl.fromTo(
        imageSlicesRef.current,
        { clipPath: 'inset(100% 0 0 0)' },
        {
          clipPath: 'inset(0% 0 0 0)',
          duration: 0.7,
          ease: 'power2.out',
          stagger: 0.06,
        },
        '-=0.5'
      );

      // Text tiles pop
      loadTl.fromTo(
        textTilesRef.current,
        { scale: 0.85, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.5,
          ease: 'back.out(1.6)',
          stagger: 0.05,
        },
        '-=0.4'
      );

      // Accent tiles flash
      loadTl.fromTo(
        accentTilesRef.current,
        { opacity: 0, scale: 0.9 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.5,
          ease: 'back.out(1.6)',
          stagger: 0.08,
        },
        '-=0.3'
      );

      // Scroll-driven exit animation
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
          onLeaveBack: () => {
            gsap.set(tilesRef.current, { opacity: 1, x: 0, y: 0, scale: 1 });
            gsap.set(imageSlicesRef.current, { opacity: 1, x: 0, y: 0 });
            gsap.set(textTilesRef.current, { opacity: 1, x: 0, y: 0 });
            gsap.set(accentTilesRef.current, { opacity: 1, scale: 1 });
          },
        },
      });

      // EXIT phase (70% - 100%)
      scrollTl.fromTo(
        tilesRef.current,
        { x: 0, y: 0, opacity: 1 },
        {
          x: '-18vw',
          y: '-18vh',
          opacity: 0,
          ease: 'power2.in',
          stagger: { amount: 0.2, from: 'random' },
        },
        0.7
      );

      scrollTl.fromTo(
        accentTilesRef.current,
        { scale: 1, opacity: 1 },
        { scale: 1.15, opacity: 0, ease: 'power2.in' },
        0.7
      );
    }, section);

    return () => ctx.revert();
  }, []);

  if (!heroConfig.heroImage || !heroConfig.titleText) return null;

  const addToTilesRef = (el: HTMLDivElement | null, index: number) => {
    if (el) tilesRef.current[index] = el;
  };

  const addToImageSlicesRef = (el: HTMLImageElement | null, index: number) => {
    if (el) imageSlicesRef.current[index] = el;
  };

  const addToTextTilesRef = (el: HTMLDivElement | null, index: number) => {
    if (el) textTilesRef.current[index] = el;
  };

  const addToAccentTilesRef = (el: HTMLDivElement | null, index: number) => {
    if (el) accentTilesRef.current[index] = el;
  };

  // Split title text into letters for grid placement
  const titleLetters = heroConfig.titleText.split('');

  return (
    <section ref={sectionRef} className="section-pinned bg-gradient-to-br from-neutral-grey to-white z-10">
      <div className="grid-checkerboard">
        {/* Row 1 */}
        <div ref={(el) => addToTilesRef(el, 0)} className="grid-tile" />
        <div ref={(el) => addToTilesRef(el, 1)} className="grid-tile" />
        <div ref={(el) => addToTilesRef(el, 2)} className="grid-tile" />
        <div ref={(el) => addToTilesRef(el, 3)} className="grid-tile" />
        <div ref={(el) => addToTilesRef(el, 4)} className="grid-tile" />
        <div ref={(el) => addToTilesRef(el, 5)} className="grid-tile" />
        <div ref={(el) => addToTilesRef(el, 6)} className="grid-tile" />
        <div ref={(el) => addToTilesRef(el, 7)} className="grid-tile" />

        {/* Row 2 - Image slices + text start */}
        <div ref={(el) => addToTilesRef(el, 8)} className="grid-tile" />
        <div ref={(el) => addToTilesRef(el, 9)} className="grid-tile" />
        <div ref={(el) => addToTilesRef(el, 10)} className="grid-tile relative">
          <img
            ref={(el) => addToImageSlicesRef(el, 0)}
            src={heroConfig.heroImage}
            alt=""
            className="image-slice absolute inset-0"
            style={{ objectPosition: '20% 20%' }}
          />
        </div>
        <div ref={(el) => addToTilesRef(el, 11)} className="grid-tile relative">
          <img
            ref={(el) => addToImageSlicesRef(el, 1)}
            src={heroConfig.heroImage}
            alt=""
            className="image-slice absolute inset-0"
            style={{ objectPosition: '40% 20%' }}
          />
        </div>
        <div ref={(el) => addToTilesRef(el, 12)} className="grid-tile relative">
          {titleLetters[0] && <div ref={(el) => addToTextTilesRef(el, 0)} className="tile-text">{titleLetters[0]}</div>}
        </div>
        <div
          ref={(el) => {
            addToTilesRef(el, 13);
            addToAccentTilesRef(el, 0);
          }}
          className="grid-tile grid-tile-accent"
        />
        <div ref={(el) => addToTilesRef(el, 14)} className="grid-tile">
          {heroConfig.subtitleLabel && <span className="font-mono-label text-neutral-dark">{heroConfig.subtitleLabel}</span>}
        </div>
        <div ref={(el) => addToTilesRef(el, 15)} className="grid-tile" />

        {/* Row 3 */}
        <div ref={(el) => addToTilesRef(el, 16)} className="grid-tile" />
        <div ref={(el) => addToTilesRef(el, 17)} className="grid-tile relative">
          {titleLetters[1] && <div ref={(el) => addToTextTilesRef(el, 1)} className="tile-text">{titleLetters[1]}</div>}
        </div>
        <div ref={(el) => addToTilesRef(el, 18)} className="grid-tile relative">
          {titleLetters[2] && <div ref={(el) => addToTextTilesRef(el, 2)} className="tile-text">{titleLetters[2]}</div>}
        </div>
        <div ref={(el) => addToTilesRef(el, 19)} className="grid-tile relative">
          <img
            ref={(el) => addToImageSlicesRef(el, 2)}
            src={heroConfig.heroImage}
            alt=""
            className="image-slice absolute inset-0"
            style={{ objectPosition: '60% 40%' }}
          />
        </div>
        <div ref={(el) => addToTilesRef(el, 20)} className="grid-tile relative">
          <img
            ref={(el) => addToImageSlicesRef(el, 3)}
            src={heroConfig.heroImage}
            alt=""
            className="image-slice absolute inset-0"
            style={{ objectPosition: '80% 40%' }}
          />
        </div>
        <div ref={(el) => addToTilesRef(el, 21)} className="grid-tile relative">
          {titleLetters[3] && <div ref={(el) => addToTextTilesRef(el, 3)} className="tile-text">{titleLetters[3]}</div>}
        </div>
        <div ref={(el) => addToTilesRef(el, 22)} className="grid-tile" />
        <div ref={(el) => addToTilesRef(el, 23)} className="grid-tile" />

        {/* Row 4 */}
        <div ref={(el) => addToTilesRef(el, 24)} className="grid-tile" />
        <div ref={(el) => addToTilesRef(el, 25)} className="grid-tile relative">
          {titleLetters[4] && <div ref={(el) => addToTextTilesRef(el, 4)} className="tile-text">{titleLetters[4]}</div>}
        </div>
        <div ref={(el) => addToTilesRef(el, 26)} className="grid-tile relative">
          {titleLetters[5] && <div ref={(el) => addToTextTilesRef(el, 5)} className="tile-text">{titleLetters[5]}</div>}
        </div>
        <div ref={(el) => addToTilesRef(el, 27)} className="grid-tile relative">
          <img
            ref={(el) => addToImageSlicesRef(el, 4)}
            src={heroConfig.heroImage}
            alt=""
            className="image-slice absolute inset-0"
            style={{ objectPosition: '30% 60%' }}
          />
        </div>
        <div ref={(el) => addToTilesRef(el, 28)} className="grid-tile relative">
          <img
            ref={(el) => addToImageSlicesRef(el, 5)}
            src={heroConfig.heroImage}
            alt=""
            className="image-slice absolute inset-0"
            style={{ objectPosition: '50% 60%' }}
          />
        </div>
        <div
          ref={(el) => {
            addToTilesRef(el, 29);
            addToAccentTilesRef(el, 1);
          }}
          className="grid-tile grid-tile-accent"
        />
        <div ref={(el) => addToTilesRef(el, 30)} className="grid-tile" />
        <div ref={(el) => addToTilesRef(el, 31)} className="grid-tile" />

        {/* Row 5 */}
        <div ref={(el) => addToTilesRef(el, 32)} className="grid-tile" />
        <div ref={(el) => addToTilesRef(el, 33)} className="grid-tile" />
        <div ref={(el) => addToTilesRef(el, 34)} className="grid-tile" />
        <div ref={(el) => addToTilesRef(el, 35)} className="grid-tile" />
        <div ref={(el) => addToTilesRef(el, 36)} className="grid-tile relative">
          {titleLetters[6] && <div ref={(el) => addToTextTilesRef(el, 6)} className="tile-text">{titleLetters[6]}</div>}
        </div>
        <div ref={(el) => addToTilesRef(el, 37)} className="grid-tile relative">
          {titleLetters[7] && <div ref={(el) => addToTextTilesRef(el, 7)} className="tile-text">{titleLetters[7]}</div>}
        </div>
        <div ref={(el) => addToTilesRef(el, 38)} className="grid-tile">
          {heroConfig.ctaText && (
            <button 
              className="cta-button"
              onClick={handleBrowseProductsClick}
            >
              {heroConfig.ctaText}
            </button>
          )}
        </div>
        <div ref={(el) => addToTilesRef(el, 39)} className="grid-tile" />

        {/* Row 6 */}
        <div ref={(el) => addToTilesRef(el, 40)} className="grid-tile" />
        <div ref={(el) => addToTilesRef(el, 41)} className="grid-tile" />
        <div ref={(el) => addToTilesRef(el, 42)} className="grid-tile" />
        <div ref={(el) => addToTilesRef(el, 43)} className="grid-tile" />
        <div ref={(el) => addToTilesRef(el, 44)} className="grid-tile relative">
          {titleLetters[8] && <div ref={(el) => addToTextTilesRef(el, 8)} className="tile-text">{titleLetters[8]}</div>}
        </div>
        <div ref={(el) => addToTilesRef(el, 45)} className="grid-tile relative">
          {titleLetters[9] && <div ref={(el) => addToTextTilesRef(el, 9)} className="tile-text">{titleLetters[9]}</div>}
        </div>
        <div ref={(el) => addToTilesRef(el, 46)} className="grid-tile" />
        <div ref={(el) => addToTilesRef(el, 47)} className="grid-tile" />
      </div>
    </section>
  );
};

// Manifesto Section
const ManifestoSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const textTiles = section.querySelectorAll('.text-tile');
      const imageTiles = section.querySelectorAll('.image-tile');
      const accentTiles = section.querySelectorAll('.accent-tile');

      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
        },
      });

      // ENTRANCE (0% - 30%)
      scrollTl.fromTo(
        textTiles,
        { y: '12vh', opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.02, ease: 'power2.out' },
        0
      );

      scrollTl.fromTo(
        imageTiles,
        { x: '-18vw', clipPath: 'inset(0 100% 0 0)' },
        { x: 0, clipPath: 'inset(0 0% 0 0)', stagger: 0.03, ease: 'power2.out' },
        0
      );

      scrollTl.fromTo(
        accentTiles,
        { scale: 0.6, opacity: 0 },
        { scale: 1, opacity: 1, stagger: 0.05, ease: 'back.out(1.4)' },
        0.12
      );

      // EXIT (70% - 100%)
      scrollTl.fromTo(
        textTiles,
        { x: 0, opacity: 1 },
        { x: '10vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        imageTiles,
        { x: 0, opacity: 1 },
        { x: '-10vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        accentTiles,
        { scale: 1, opacity: 1 },
        { scale: 1.2, opacity: 0, ease: 'power2.in' },
        0.7
      );
    }, section);

    return () => ctx.revert();
  }, []);

  if (!manifestoConfig.image || manifestoConfig.phrases.length === 0) return null;

  return (
    <section ref={sectionRef} className="section-pinned bg-gradient-to-br from-neutral-grey to-white z-20">
      <div className="grid-checkerboard">
        {/* Row 1 */}
        <div className="grid-tile" /><div className="grid-tile" /><div className="grid-tile" />
        <div className="grid-tile" /><div className="grid-tile" /><div className="grid-tile" />
        <div className="grid-tile" /><div className="grid-tile" />

        {/* Row 2 */}
        <div className="grid-tile" />
        <div className="grid-tile image-tile relative overflow-hidden">
          <img src={manifestoConfig.image} alt="" className="image-slice absolute inset-0" style={{ objectPosition: '10% 20%' }} />
        </div>
        <div className="grid-tile image-tile relative overflow-hidden">
          <img src={manifestoConfig.image} alt="" className="image-slice absolute inset-0" style={{ objectPosition: '30% 20%' }} />
        </div>
        <div className="grid-tile accent-tile grid-tile-accent" />
        {manifestoConfig.phrases.slice(0, 4).map((phrase, i) => (
          <div key={i} className="grid-tile text-tile"><span className="tile-text">{phrase}</span></div>
        ))}

        {/* Row 3 */}
        <div className="grid-tile" />
        <div className="grid-tile image-tile relative overflow-hidden">
          <img src={manifestoConfig.image} alt="" className="image-slice absolute inset-0" style={{ objectPosition: '10% 50%' }} />
        </div>
        <div className="grid-tile image-tile relative overflow-hidden">
          <img src={manifestoConfig.image} alt="" className="image-slice absolute inset-0" style={{ objectPosition: '30% 50%' }} />
        </div>
        <div className="grid-tile image-tile relative overflow-hidden">
          <img src={manifestoConfig.image} alt="" className="image-slice absolute inset-0" style={{ objectPosition: '50% 50%' }} />
        </div>
        {manifestoConfig.phrases.slice(4, 6).map((phrase, i) => (
          <div key={i} className="grid-tile text-tile"><span className="tile-text">{phrase}</span></div>
        ))}
        <div className="grid-tile" />
        <div className="grid-tile" />

        {/* Row 4 */}
        <div className="grid-tile" />
        <div className="grid-tile image-tile relative overflow-hidden">
          <img src={manifestoConfig.image} alt="" className="image-slice absolute inset-0" style={{ objectPosition: '20% 80%' }} />
        </div>
        <div className="grid-tile" />
        <div className="grid-tile accent-tile grid-tile-accent" />
        <div className="grid-tile" />
        {manifestoConfig.phrases.slice(6, 9).map((phrase, i) => (
          <div key={i} className="grid-tile text-tile"><span className="tile-text">{phrase}</span></div>
        ))}

        {/* Row 5 */}
        <div className="grid-tile" /><div className="grid-tile" /><div className="grid-tile" />
        <div className="grid-tile" />
        <div className="grid-tile accent-tile grid-tile-accent" />
        <div className="grid-tile" />
        <div className="grid-tile flex items-center justify-center">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-lipstick-black">
            <path d="M8 4L16 12L8 20" stroke="currentColor" strokeWidth="2" />
          </svg>
        </div>
        <div className="grid-tile" />

        {/* Row 6 */}
        <div className="grid-tile" /><div className="grid-tile" /><div className="grid-tile" />
        <div className="grid-tile" /><div className="grid-tile" /><div className="grid-tile" />
        <div className="grid-tile" /><div className="grid-tile" />
      </div>
    </section>
  );
};

// Product Spotlight Section
const ProductSpotlightSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const productTiles = section.querySelectorAll('.product-tile');
      const portraitTiles = section.querySelectorAll('.portrait-tile');
      const textTiles = section.querySelectorAll('.text-tile');
      const accentTiles = section.querySelectorAll('.accent-tile');

      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=140%',
          pin: true,
          scrub: 0.6,
        },
      });

      // ENTRANCE (0% - 30%)
      scrollTl.fromTo(
        productTiles,
        { x: '-30vw', rotate: -6, opacity: 0 },
        { x: 0, rotate: 0, opacity: 1, stagger: 0.02, ease: 'power2.out' },
        0
      );

      scrollTl.fromTo(
        portraitTiles,
        { y: '35vh', opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.03, ease: 'power2.out' },
        0.06
      );

      scrollTl.fromTo(
        textTiles,
        { x: '12vw', opacity: 0 },
        { x: 0, opacity: 1, stagger: 0.02, ease: 'power2.out' },
        0.1
      );

      scrollTl.fromTo(
        accentTiles,
        { scale: 0.7, opacity: 0 },
        { scale: 1, opacity: 1, stagger: 0.05, ease: 'back.out(1.4)' },
        0.15
      );

      // EXIT (70% - 100%)
      scrollTl.fromTo(
        [productTiles, portraitTiles],
        { y: 0, opacity: 1 },
        { y: '-18vh', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        textTiles,
        { x: 0, opacity: 1 },
        { x: '14vw', opacity: 0, ease: 'power2.in' },
        0.7
      );
    }, section);

    return () => ctx.revert();
  }, []);

  if (!productSpotlightConfig.productImage || !productSpotlightConfig.portraitImage) return null;

  return (
    <section ref={sectionRef} id="shop" className="section-pinned bg-lipstick-grey z-30">
      <div className="grid-checkerboard">
        {/* Row 1 */}
        <div className="grid-tile" /><div className="grid-tile" /><div className="grid-tile" />
        <div className="grid-tile" /><div className="grid-tile" /><div className="grid-tile" />
        <div className="grid-tile" /><div className="grid-tile" />

        {/* Row 2 */}
        <div className="grid-tile" />
        <div className="grid-tile product-tile relative overflow-hidden">
          <img src={productSpotlightConfig.productImage} alt="" className="image-slice absolute inset-0" style={{ objectPosition: '30% 30%' }} />
        </div>
        <div className="grid-tile product-tile relative overflow-hidden">
          <img src={productSpotlightConfig.productImage} alt="" className="image-slice absolute inset-0" style={{ objectPosition: '60% 30%' }} />
        </div>
        <div className="grid-tile portrait-tile relative overflow-hidden">
          <img src={productSpotlightConfig.portraitImage} alt="" className="image-slice absolute inset-0" style={{ objectPosition: '20% 20%' }} />
        </div>
        <div className="grid-tile portrait-tile relative overflow-hidden">
          <img src={productSpotlightConfig.portraitImage} alt="" className="image-slice absolute inset-0" style={{ objectPosition: '50% 20%' }} />
        </div>
        <div className="grid-tile accent-tile grid-tile-accent" />
        {productSpotlightConfig.titlePhrases[0] && (
          <div className="grid-tile text-tile"><span className="tile-text">{productSpotlightConfig.titlePhrases[0]}</span></div>
        )}
        <div className="grid-tile" />

        {/* Row 3 */}
        <div className="grid-tile" />
        <div className="grid-tile product-tile relative overflow-hidden">
          <img src={productSpotlightConfig.productImage} alt="" className="image-slice absolute inset-0" style={{ objectPosition: '30% 60%' }} />
        </div>
        <div className="grid-tile product-tile relative overflow-hidden">
          <img src={productSpotlightConfig.productImage} alt="" className="image-slice absolute inset-0" style={{ objectPosition: '60% 60%' }} />
        </div>
        <div className="grid-tile portrait-tile relative overflow-hidden">
          <img src={productSpotlightConfig.portraitImage} alt="" className="image-slice absolute inset-0" style={{ objectPosition: '20% 50%' }} />
        </div>
        <div className="grid-tile portrait-tile relative overflow-hidden">
          <img src={productSpotlightConfig.portraitImage} alt="" className="image-slice absolute inset-0" style={{ objectPosition: '50% 50%' }} />
        </div>
        <div className="grid-tile portrait-tile relative overflow-hidden">
          <img src={productSpotlightConfig.portraitImage} alt="" className="image-slice absolute inset-0" style={{ objectPosition: '80% 50%' }} />
        </div>
        {productSpotlightConfig.titlePhrases.slice(1, 3).map((phrase, i) => (
          <div key={i} className="grid-tile text-tile"><span className="tile-text">{phrase}</span></div>
        ))}

        {/* Row 4 */}
        <div className="grid-tile" /><div className="grid-tile" />
        <div className="grid-tile portrait-tile relative overflow-hidden">
          <img src={productSpotlightConfig.portraitImage} alt="" className="image-slice absolute inset-0" style={{ objectPosition: '30% 80%' }} />
        </div>
        <div className="grid-tile portrait-tile relative overflow-hidden">
          <img src={productSpotlightConfig.portraitImage} alt="" className="image-slice absolute inset-0" style={{ objectPosition: '60% 80%' }} />
        </div>
        <div className="grid-tile accent-tile grid-tile-accent" />
        {productSpotlightConfig.titlePhrases.slice(3, 6).map((phrase, i) => (
          <div key={i} className="grid-tile text-tile"><span className="tile-text">{phrase}</span></div>
        ))}

        {/* Row 5 */}
        <div className="grid-tile" /><div className="grid-tile" /><div className="grid-tile" />
        <div className="grid-tile" /><div className="grid-tile" />
        <div className="grid-tile accent-tile grid-tile-accent" />
        <div className="grid-tile" /><div className="grid-tile" />

        {/* Row 6 */}
        <div className="grid-tile" /><div className="grid-tile" /><div className="grid-tile" />
        <div className="grid-tile" /><div className="grid-tile" />
        {productSpotlightConfig.ctaText && (
          <div className="grid-tile flex items-center justify-center">
            <button className="cta-button">{productSpotlightConfig.ctaText}</button>
          </div>
        )}
        {productSpotlightConfig.price && (
          <div className="grid-tile flex items-center justify-center">
            <span className="font-mono-label text-lipstick-black">{productSpotlightConfig.price}</span>
          </div>
        )}
        <div className="grid-tile" />
      </div>
    </section>
  );
};

// Search Section
const SearchSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [searchQuery, setSearchQuery] = useState('');

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const heading = section.querySelector('.search-heading');
      const searchBox = section.querySelector('.search-box');
      const tags = section.querySelectorAll('.search-tag');

      gsap.fromTo(
        heading,
        { y: '6vh', opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: heading,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      gsap.fromTo(
        searchBox,
        { y: '4vh', opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          delay: 0.2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: searchBox,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      gsap.fromTo(
        tags,
        { y: '2vh', opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.05,
          duration: 0.5,
          delay: 0.4,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: tags[0],
            start: 'top 90%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      alert(`Searching for: ${searchQuery}`);
    }
  };

  return (
    <section ref={sectionRef} id="search" className="relative bg-gradient-to-b from-tech-blue-light/5 to-white z-35 py-16">
      <div className="max-w-5xl mx-auto px-8">
        <div className="search-heading text-center mb-10">
          {searchConfig.heading.map((line, i) => (
            <h2 key={i} className="font-heading text-4xl md:text-6xl text-tech-blue mb-2">{line}</h2>
          ))}
          {searchConfig.headingAccent && (
            <h2 className="font-heading text-4xl md:text-6xl text-accent-gold">{searchConfig.headingAccent}</h2>
          )}
        </div>

        <p className="text-center font-body text-text-secondary mb-8 max-w-2xl mx-auto">
          {searchConfig.description}
        </p>

        <form onSubmit={handleSearch} className="search-box relative max-w-3xl mx-auto mb-8">
          <div className="flex items-center bg-white border-2 border-tech-blue/20 focus-within:border-accent-gold transition-colors overflow-hidden">
            <div className="pl-4 pr-2">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-lipstick-text-secondary">
                <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="2"/>
                <path d="M21 21L16.65 16.65" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={searchConfig.placeholder}
              className="flex-1 px-4 py-4 text-lg font-body text-text-primary bg-transparent focus:outline-none"
            />
            <button
              type="submit"
              className="bg-tech-blue text-white px-8 py-4 font-heading text-lg hover:bg-tech-blue-dark transition-colors"
            >
              {searchConfig.buttonText}
            </button>
          </div>
        </form>

        <div className="flex flex-wrap justify-center gap-3">
          <span className="font-mono-label text-lipstick-text-secondary text-sm">Popular:</span>
          {searchConfig.popularSearches.map((term, i) => (
            <button
              key={i}
              onClick={() => setSearchQuery(term)}
              className="search-tag px-4 py-2 border border-tech-blue/20 text-sm font-mono-label text-text-primary hover:border-accent-gold hover:text-accent-gold transition-colors"
            >
              {term}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

// Brands Section
const BrandsSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const heading = section.querySelector('.brands-heading');
      const description = section.querySelector('.brands-description');
      const brandItems = section.querySelectorAll('.brand-item');

      gsap.fromTo(
        heading,
        { y: '6vh', opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: heading,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      gsap.fromTo(
        description,
        { y: '4vh', opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          delay: 0.15,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: description,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      brandItems.forEach((item, i) => {
        gsap.fromTo(
          item,
          { y: '3vh', opacity: 0, scale: 0.95 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.5,
            delay: 0.1 + i * 0.04,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 90%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  if (brandsSectionConfig.brands.length === 0) return null;

  return (
    <section ref={sectionRef} id="brands" className="relative bg-gradient-to-b from-white to-neutral-grey z-36 py-16 border-y border-neutral-dark/10">
      <div className="max-w-7xl mx-auto px-8">
        <div className="brands-heading text-center mb-6">
          {brandsSectionConfig.heading.map((line, i) => (
            <h2 key={i} className="font-heading text-4xl md:text-5xl text-lipstick-black mb-2">{line}</h2>
          ))}
          {brandsSectionConfig.headingAccent && (
            <h2 className="font-heading text-4xl md:text-5xl text-accent-gold">{brandsSectionConfig.headingAccent}</h2>
          )}
        </div>

        <p className="brands-description text-center font-body text-lipstick-text-secondary mb-12 max-w-2xl mx-auto">
          {brandsSectionConfig.description}
        </p>

        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7 gap-4">
          {brandsSectionConfig.brands.map((brand, i) => (
            <a
              key={i}
              href={brand.href}
              className="brand-item group bg-white border border-neutral-dark/10 hover:border-accent-gold transition-all duration-300 p-4 flex items-center justify-center aspect-[3/2]"
            >
              <img
                src={brand.logo}
                alt={brand.name}
                className="max-w-full max-h-full object-contain filter grayscale group-hover:grayscale-0 transition-all duration-300"
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

// Texture Study Section
const TextureSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const macroTiles = section.querySelectorAll('.macro-tile');
      const portraitTiles = section.querySelectorAll('.portrait-tile');
      const textTiles = section.querySelectorAll('.text-tile');
      const accentTiles = section.querySelectorAll('.accent-tile');

      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
        },
      });

      // ENTRANCE (0% - 30%)
      scrollTl.fromTo(
        macroTiles,
        { scale: 1.25, x: '10vw', opacity: 0 },
        { scale: 1, x: 0, opacity: 1, stagger: 0.02, ease: 'power2.out' },
        0
      );

      scrollTl.fromTo(
        portraitTiles,
        { x: '-22vw', opacity: 0 },
        { x: 0, opacity: 1, stagger: 0.03, ease: 'power2.out' },
        0.05
      );

      scrollTl.fromTo(
        textTiles,
        { y: '10vh', opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.02, ease: 'power2.out' },
        0.1
      );

      scrollTl.fromTo(
        accentTiles,
        { scale: 0.6, opacity: 0 },
        { scale: 1, opacity: 1, stagger: 0.05, ease: 'back.out(1.4)' },
        0.15
      );

      // EXIT (70% - 100%)
      scrollTl.fromTo(
        macroTiles,
        { x: 0, opacity: 1 },
        { x: '-12vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        textTiles,
        { y: 0, opacity: 1 },
        { y: '-10vh', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        accentTiles,
        { scale: 1, opacity: 1 },
        { scale: 1.15, opacity: 0, ease: 'power2.in' },
        0.7
      );
    }, section);

    return () => ctx.revert();
  }, []);

  if (!textureConfig.portraitImage || !textureConfig.macroImage) return null;

  return (
    <section ref={sectionRef} className="section-pinned bg-lipstick-grey z-40">
        <div className="grid-checkerboard">
        {/* Row 1 */}
        <div className="grid-tile" /><div className="grid-tile" /><div className="grid-tile" />
        <div className="grid-tile" /><div className="grid-tile" /><div className="grid-tile" />
        <div className="grid-tile" /><div className="grid-tile" />

        {/* Row 2 */}
        <div className="grid-tile" />
        <div className="grid-tile portrait-tile relative overflow-hidden">
          <img src={textureConfig.portraitImage} alt="" className="image-slice absolute inset-0" style={{ objectPosition: '20% 30%' }} />
        </div>
        <div className="grid-tile portrait-tile relative overflow-hidden">
          <img src={textureConfig.portraitImage} alt="" className="image-slice absolute inset-0" style={{ objectPosition: '50% 30%' }} />
        </div>
        <div className="grid-tile macro-tile relative overflow-hidden">
          <img src={textureConfig.macroImage} alt="" className="image-slice absolute inset-0" style={{ objectPosition: '30% 30%' }} />
        </div>
        <div className="grid-tile macro-tile relative overflow-hidden">
          <img src={textureConfig.macroImage} alt="" className="image-slice absolute inset-0" style={{ objectPosition: '60% 30%' }} />
        </div>
        <div className="grid-tile accent-tile grid-tile-accent" />
        {textureConfig.titlePhrases.slice(0, 2).map((phrase, i) => (
          <div key={i} className="grid-tile text-tile"><span className="tile-text">{phrase}</span></div>
        ))}

        {/* Row 3 */}
        <div className="grid-tile" />
        <div className="grid-tile portrait-tile relative overflow-hidden">
          <img src={textureConfig.portraitImage} alt="" className="image-slice absolute inset-0" style={{ objectPosition: '20% 60%' }} />
        </div>
        <div className="grid-tile portrait-tile relative overflow-hidden">
          <img src={textureConfig.portraitImage} alt="" className="image-slice absolute inset-0" style={{ objectPosition: '50% 60%' }} />
        </div>
        <div className="grid-tile macro-tile relative overflow-hidden">
          <img src={textureConfig.macroImage} alt="" className="image-slice absolute inset-0" style={{ objectPosition: '30% 60%' }} />
        </div>
        <div className="grid-tile macro-tile relative overflow-hidden">
          <img src={textureConfig.macroImage} alt="" className="image-slice absolute inset-0" style={{ objectPosition: '60% 60%' }} />
        </div>
        <div className="grid-tile macro-tile relative overflow-hidden">
          <img src={textureConfig.macroImage} alt="" className="image-slice absolute inset-0" style={{ objectPosition: '80% 60%' }} />
        </div>
        {textureConfig.titlePhrases.slice(2, 4).map((phrase, i) => (
          <div key={i} className="grid-tile text-tile"><span className="tile-text">{phrase}</span></div>
        ))}

        {/* Row 4 */}
        <div className="grid-tile" /><div className="grid-tile" />
        <div className="grid-tile macro-tile relative overflow-hidden">
          <img src={textureConfig.macroImage} alt="" className="image-slice absolute inset-0" style={{ objectPosition: '40% 80%' }} />
        </div>
        <div className="grid-tile macro-tile relative overflow-hidden">
          <img src={textureConfig.macroImage} alt="" className="image-slice absolute inset-0" style={{ objectPosition: '70% 80%' }} />
        </div>
        <div className="grid-tile accent-tile grid-tile-accent" />
        {textureConfig.titlePhrases.slice(4, 6).map((phrase, i) => (
          <div key={i} className="grid-tile text-tile"><span className="tile-text">{phrase}</span></div>
        ))}
        <div className="grid-tile accent-tile grid-tile-accent" />

        {/* Row 5 */}
        <div className="grid-tile" /><div className="grid-tile" /><div className="grid-tile" />
        <div className="grid-tile" /><div className="grid-tile" /><div className="grid-tile" />
        <div className="grid-tile flex items-center justify-center">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="text-lipstick-black">
            <path d="M10 0V20M0 10H20" stroke="currentColor" strokeWidth="2" />
          </svg>
        </div>
        <div className="grid-tile" />

        {/* Row 6 */}
        <div className="grid-tile col-span-8 flex items-center justify-center">
          {textureConfig.subtitle && <span className="font-mono-label text-lipstick-text-secondary">{textureConfig.subtitle}</span>}
        </div>
      </div>
    </section>
  );
};

// Quality Assurance Section
const QualityAssuranceSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const title = section.querySelector('.quality-title');
      const commitment = section.querySelector('.quality-commitment');
      const pillars = section.querySelectorAll('.quality-pillar');
      const benefits = section.querySelectorAll('.quality-benefit');
      const closing = section.querySelector('.quality-closing');

      gsap.fromTo(
        title,
        { y: '4vh', opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: title,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      gsap.fromTo(
        commitment,
        { y: '3vh', opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      gsap.fromTo(
        pillars,
        { y: '2vh', opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.1,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      gsap.fromTo(
        benefits,
        { y: '2vh', opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.05,
          duration: 0.5,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 65%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      gsap.fromTo(
        closing,
        { y: '2vh', opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 60%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="quality-assurance" className="relative bg-gradient-to-b from-white to-neutral-grey z-45 py-20">
      <div className="max-w-6xl mx-auto px-8">
        {/* Title */}
        <div className="text-center mb-16">
          <h1 className="quality-title font-heading text-5xl md:text-6xl text-tech-blue mb-4">
            {qualityAssuranceConfig.englishTitle}
          </h1>
          <h2 className="quality-title font-heading text-3xl md:text-4xl text-text-secondary mb-8">
            {qualityAssuranceConfig.chineseTitle}
          </h2>
        </div>

        {/* Commitment to Excellence */}
        <div className="mb-16">
          <h3 className="quality-commitment font-heading text-3xl text-accent-gold mb-6">
            {qualityAssuranceConfig.commitmentTitle}
          </h3>
          <p className="quality-commitment font-body text-text-primary text-lg leading-relaxed">
            {qualityAssuranceConfig.commitmentDescription}
          </p>
        </div>

        {/* Quality Management Framework */}
        <div className="mb-20">
          <h3 className="font-heading text-3xl text-tech-blue mb-10 text-center">
            Our Quality Management Framework
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {qualityAssuranceConfig.pillars.map((pillar, index) => (
              <div key={index} className="quality-pillar p-8 bg-white rounded-xl border border-tech-blue/20 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="flex items-start mb-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-tech-blue/10 rounded-full flex items-center justify-center mr-4">
                    <span className="font-heading text-tech-blue text-xl">{index + 1}</span>
                  </div>
                  <div>
                    <h4 className="font-heading text-xl text-tech-blue mb-2">
                      {pillar.chineseTitle}
                    </h4>
                    <h5 className="font-body text-text-secondary text-base italic mb-3">
                      {pillar.englishTitle}
                    </h5>
                  </div>
                </div>
                <div className="space-y-4">
                  {pillar.chinesePoints.map((point, pointIndex) => (
                    <p key={`chinese-${pointIndex}`} className="font-body text-text-primary text-base">
                      {point}
                    </p>
                  ))}
                  {pillar.englishPoints.map((point, pointIndex) => (
                    <p key={`english-${pointIndex}`} className="font-body text-text-secondary text-sm italic mt-2">
                      {point}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Why Partner With Us for Quality? */}
        <div className="mb-16">
          <h3 className="font-heading text-3xl text-accent-gold mb-10 text-center">
            Why Partner With Us for Quality?
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {qualityAssuranceConfig.benefits.map((benefit, index) => (
              <div key={index} className="quality-benefit p-6 bg-accent-gold/5 rounded-lg border border-accent-gold/20 hover:border-accent-gold transition-colors duration-300">
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 bg-accent-gold/20 rounded-full flex items-center justify-center mr-3">
                    <span className="text-accent-gold font-heading">✓</span>
                  </div>
                  <div>
                    <h4 className="font-heading text-lg text-accent-gold">
                      {benefit.chineseTitle}
                    </h4>
                    <h5 className="font-body text-text-secondary text-sm italic">
                      {benefit.englishTitle}
                    </h5>
                  </div>
                </div>
                <p className="font-body text-text-primary">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Closing Statement */}
        <div className="text-center pt-8 border-t border-tech-blue/20">
          <p className="quality-closing font-heading text-2xl text-tech-blue italic">
            {qualityAssuranceConfig.closingStatement}
          </p>
        </div>
      </div>
    </section>
  );
};

// Shade Range Section (Flowing)
const ShadeRangeSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const heading = section.querySelector('.section-heading');
      const cards = section.querySelectorAll('.shade-card');

      gsap.fromTo(
        heading,
        { y: '8vh', opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: heading,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      cards.forEach((card, i) => {
        gsap.fromTo(
          card,
          { y: '10vh', rotate: -1.5, opacity: 0 },
          {
            y: 0,
            rotate: 0,
            opacity: 1,
            duration: 0.7,
            delay: i * 0.08,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  if (shadeRangeConfig.shades.length === 0 || shadeRangeConfig.heading.length === 0) return null;

  return (
    <section ref={sectionRef} id="shades" className="relative bg-lipstick-grey z-50 py-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-8">
        <div className="section-heading mb-16">
          {shadeRangeConfig.heading.map((line, i) => (
            <h2 key={i} className="font-heading text-5xl md:text-7xl text-lipstick-black mb-4">{line}</h2>
          ))}
          {shadeRangeConfig.headingAccent && (
            <h2 className="font-heading text-5xl md:text-7xl text-accent-gold">{shadeRangeConfig.headingAccent}</h2>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {shadeRangeConfig.shades.map((shade) => (
            <div
              key={shade.name}
              className="shade-card group relative bg-white border border-lipstick-black/20 overflow-hidden"
            >
              <div className="aspect-square relative overflow-hidden">
                <img
                  src={shade.image}
                  alt={shade.name}
                  className="w-full h-full object-cover filter grayscale contrast-125 group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-accent-gold/0 group-hover:bg-accent-gold/10 transition-colors duration-300" />
              </div>
              <div className="p-6 flex items-center justify-between">
                <div>
                  <h3 className="font-heading text-xl text-lipstick-black">{shade.name}</h3>
                  {shadeRangeConfig.price && <span className="font-mono-label text-lipstick-text-secondary">{shadeRangeConfig.price}</span>}
                </div>
                <div className="w-10 h-10 bg-accent-gold animate-pulse-scale rounded-full flex items-center justify-center">
                  <span className="text-white text-xs">+</span>
                </div>
              </div>
              {shadeRangeConfig.ctaText && <button className="w-full cta-button">{shadeRangeConfig.ctaText}</button>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Final Statement Section
const FinalStatementSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const imageTiles = section.querySelectorAll('.image-tile');
      const textTiles = section.querySelectorAll('.text-tile');
      const accentTiles = section.querySelectorAll('.accent-tile');

      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=120%',
          pin: true,
          scrub: 0.6,
        },
      });

      // ENTRANCE (0% - 30%)
      scrollTl.fromTo(
        imageTiles,
        { x: (i) => (i < 4 ? '-18vw' : '18vw'), opacity: 0 },
        { x: 0, opacity: 1, stagger: 0.02, ease: 'power2.out' },
        0
      );

      scrollTl.fromTo(
        textTiles,
        { y: '12vh', opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.02, ease: 'power2.out' },
        0.08
      );

      scrollTl.fromTo(
        accentTiles,
        { scale: 0.7, opacity: 0 },
        { scale: 1, opacity: 1, stagger: 0.05, ease: 'back.out(1.4)' },
        0.15
      );

      // EXIT (70% - 100%)
      scrollTl.fromTo(
        [...imageTiles, ...textTiles],
        { opacity: 1 },
        { opacity: 0, ease: 'power2.in' },
        0.7
      );
    }, section);

    return () => ctx.revert();
  }, []);

  if (!finalStatementConfig.image1 || !finalStatementConfig.image2) return null;

  return (
    <section ref={sectionRef} id="story" className="section-pinned bg-lipstick-grey z-[60]">
      <div className="grid-checkerboard">
        {/* Row 1 */}
        <div className="grid-tile" /><div className="grid-tile" /><div className="grid-tile" />
        <div className="grid-tile" /><div className="grid-tile" /><div className="grid-tile" />
        <div className="grid-tile" /><div className="grid-tile" />

        {/* Row 2 */}
        <div className="grid-tile" />
        <div className="grid-tile image-tile relative overflow-hidden">
          <img src={finalStatementConfig.image1} alt="" className="image-slice absolute inset-0" style={{ objectPosition: '20% 30%' }} />
        </div>
        <div className="grid-tile image-tile relative overflow-hidden">
          <img src={finalStatementConfig.image1} alt="" className="image-slice absolute inset-0" style={{ objectPosition: '50% 30%' }} />
        </div>
        <div className="grid-tile image-tile relative overflow-hidden">
          <img src={finalStatementConfig.image2} alt="" className="image-slice absolute inset-0" style={{ objectPosition: '30% 30%' }} />
        </div>
        <div className="grid-tile image-tile relative overflow-hidden">
          <img src={finalStatementConfig.image2} alt="" className="image-slice absolute inset-0" style={{ objectPosition: '60% 30%' }} />
        </div>
        <div className="grid-tile accent-tile grid-tile-accent" />
        {finalStatementConfig.phrases.slice(0, 2).map((phrase, i) => (
          <div key={i} className="grid-tile text-tile"><span className="tile-text">{phrase}</span></div>
        ))}

        {/* Row 3 */}
        <div className="grid-tile" />
        <div className="grid-tile image-tile relative overflow-hidden">
          <img src={finalStatementConfig.image1} alt="" className="image-slice absolute inset-0" style={{ objectPosition: '20% 60%' }} />
        </div>
        <div className="grid-tile image-tile relative overflow-hidden">
          <img src={finalStatementConfig.image1} alt="" className="image-slice absolute inset-0" style={{ objectPosition: '50% 60%' }} />
        </div>
        <div className="grid-tile image-tile relative overflow-hidden">
          <img src={finalStatementConfig.image2} alt="" className="image-slice absolute inset-0" style={{ objectPosition: '30% 60%' }} />
        </div>
        <div className="grid-tile image-tile relative overflow-hidden">
          <img src={finalStatementConfig.image2} alt="" className="image-slice absolute inset-0" style={{ objectPosition: '60% 60%' }} />
        </div>
        <div className="grid-tile accent-tile grid-tile-accent" />
        {finalStatementConfig.phrases.slice(2, 4).map((phrase, i) => (
          <div key={i} className="grid-tile text-tile"><span className="tile-text">{phrase}</span></div>
        ))}

        {/* Row 4 */}
        <div className="grid-tile" /><div className="grid-tile" /><div className="grid-tile" />
        <div className="grid-tile" />
        <div className="grid-tile accent-tile grid-tile-accent" />
        {finalStatementConfig.phrases.slice(4, 7).map((phrase, i) => (
          <div key={i} className="grid-tile text-tile"><span className="tile-text">{phrase}</span></div>
        ))}

        {/* Row 5 */}
        <div className="grid-tile" /><div className="grid-tile" /><div className="grid-tile" />
        <div className="grid-tile" /><div className="grid-tile" /><div className="grid-tile" />
        <div className="grid-tile" /><div className="grid-tile" />

        {/* Row 6 */}
        <div className="grid-tile col-span-8 flex items-center justify-center">
          {finalStatementConfig.subtitle && <span className="font-mono-label text-lipstick-text-secondary">{finalStatementConfig.subtitle}</span>}
        </div>
      </div>
    </section>
  );
};

// Contact Section
const ContactSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const formBlock = section.querySelector('.form-block');
      const tiles = section.querySelectorAll('.contact-tile');

      gsap.fromTo(
        formBlock,
        { y: '6vh', opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: formBlock,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      gsap.fromTo(
        tiles,
        { y: '4vh', opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.05,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  if (contactConfig.formHeading.length === 0) return null;

  return (
    <section ref={sectionRef} id="contact" className="relative bg-gradient-to-br from-tech-blue-dark to-neutral-black z-[70] py-20 min-h-[60vh]">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Left Links */}
          {contactConfig.leftLinks.length > 0 && (
            <div className="flex flex-col gap-4">
              {contactConfig.leftLinks.map((link, i) => (
                <div key={i} className="contact-tile p-6 border border-white/20 hover:border-accent-gold transition-colors cursor-pointer">
                  <span className="font-heading text-white text-xl">{link}</span>
                </div>
              ))}
            </div>
          )}

          {/* Center Form */}
          <div className="form-block lg:col-span-1">
            {contactConfig.formHeading.map((line, i) => (
              <h2 key={i} className="font-heading text-4xl text-white mb-2">{line}</h2>
            ))}
            {contactConfig.formHeadingAccent && (
              <h2 className="font-heading text-4xl text-accent-gold mb-8">{contactConfig.formHeadingAccent}</h2>
            )}
            {contactConfig.formDescription && (
              <p className="font-body text-white/70 mb-8 text-sm">{contactConfig.formDescription}</p>
            )}
            <form className="flex flex-col gap-4">
              <input
                type="email"
                placeholder={contactConfig.emailPlaceholder || "YOUR EMAIL"}
                className="bg-transparent border border-white/30 px-4 py-3 text-white font-mono text-sm focus:border-accent-gold focus:outline-none transition-colors"
              />
              {contactConfig.subscribeButtonText && (
                <button type="submit" className="cta-button w-full">{contactConfig.subscribeButtonText}</button>
              )}
            </form>
          </div>

          {/* Right Company Info */}
          <div className="flex flex-col gap-4">
            {contactConfig.companyInfo && (
              <>
                <div className="contact-tile p-6 border border-white/20 hover:border-accent-gold transition-colors">
                  <h3 className="font-heading text-white text-xl mb-2">公司地址</h3>
                  <p className="font-body text-white/70 text-sm">{contactConfig.companyInfo.address}</p>
                </div>
                <div className="contact-tile p-6 border border-white/20 hover:border-accent-gold transition-colors">
                  <h3 className="font-heading text-white text-xl mb-2">联系邮箱</h3>
                  <p className="font-mono-label text-white/70 text-sm">{contactConfig.companyInfo.email}</p>
                </div>
              </>
            )}
            {contactConfig.socialLinks.length > 0 && (
              <>
                {contactConfig.socialLinks.map((link, i) => (
                  <a key={i} href={link.href} className="contact-tile p-6 border border-white/20 hover:border-accent-gold transition-colors cursor-pointer">
                    <span className="font-heading text-white text-xl">{link.label}</span>
                  </a>
                ))}
              </>
            )}
          </div>
        </div>

        {(contactConfig.copyright || contactConfig.tagline) && (
          <div className="mt-20 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
            {contactConfig.copyright && <span className="font-mono-label text-white/40">{contactConfig.copyright}</span>}
            {contactConfig.tagline && <span className="font-mono-label text-white/40">{contactConfig.tagline}</span>}
          </div>
        )}
      </div>
    </section>
  );
};

// Company Profile Section
const CompanyProfileSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const title = section.querySelector('.company-title');
      const descriptions = section.querySelectorAll('.company-description');
      const businessItems = section.querySelectorAll('.business-item');
      const advantageItems = section.querySelectorAll('.advantage-item');

      gsap.fromTo(
        title,
        { y: '4vh', opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: title,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      gsap.fromTo(
        descriptions,
        { y: '3vh', opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.1,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      gsap.fromTo(
        businessItems,
        { y: '2vh', opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.05,
          duration: 0.5,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      gsap.fromTo(
        advantageItems,
        { y: '2vh', opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.05,
          duration: 0.5,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 65%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="company-profile" className="relative bg-gradient-to-b from-white to-neutral-grey z-[60] py-20">
      <div className="max-w-7xl mx-auto px-8">
        {/* Company Name */}
        <div className="mb-12">
          <h1 className="company-title font-heading text-5xl text-tech-blue mb-4">
            {companyProfileConfig.chineseName}
          </h1>
          <h2 className="company-title font-heading text-3xl text-text-secondary mb-8">
            {companyProfileConfig.englishName}
          </h2>
        </div>

        {/* Company Description */}
        <div className="mb-12">
          {companyProfileConfig.chineseDescription.map((desc, index) => (
            <p key={index} className="company-description font-body text-text-primary text-lg mb-4">
              {desc}
            </p>
          ))}
          <div className="mt-8">
            {companyProfileConfig.englishDescription.map((desc, index) => (
              <p key={index} className="company-description font-body text-text-secondary text-base mb-3 italic">
                {desc}
              </p>
            ))}
          </div>
        </div>

        {/* Core Business */}
        <div className="mb-12">
          <h3 className="font-heading text-3xl text-tech-blue mb-6">核心业务与产品</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {companyProfileConfig.coreBusiness.map((business, index) => (
              <div key={index} className="business-item p-6 bg-tech-blue/5 rounded-lg border border-tech-blue/20">
                <h4 className="font-heading text-xl text-tech-blue mb-4">{business.title}</h4>
                <ul className="space-y-2">
                  {business.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="font-body text-text-primary flex items-start">
                      <span className="text-accent-gold mr-2">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Service Advantages */}
        <div>
          <h3 className="font-heading text-3xl text-accent-gold mb-6">服务优势</h3>
          <div className="space-y-4">
            {companyProfileConfig.serviceAdvantages.map((advantage, index) => (
              <div key={index} className="advantage-item p-4 bg-accent-gold/5 rounded-lg border border-accent-gold/20">
                <p className="font-body text-text-primary">{advantage}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// Main App
function App() {
  useEffect(() => {
    // Global snap configuration for pinned sections
    const setupSnap = () => {
      const pinned = ScrollTrigger.getAll()
        .filter((st) => st.vars.pin)
        .sort((a, b) => a.start - b.start);

      const maxScroll = ScrollTrigger.maxScroll(window);
      if (!maxScroll || pinned.length === 0) return;

      const pinnedRanges = pinned.map((st) => ({
        start: st.start / maxScroll,
        end: (st.end ?? st.start) / maxScroll,
        center: (st.start + ((st.end ?? st.start) - st.start) * 0.5) / maxScroll,
      }));

      ScrollTrigger.create({
        snap: {
          snapTo: (value) => {
            const inPinned = pinnedRanges.some(
              (r) => value >= r.start - 0.02 && value <= r.end + 0.02
            );
            if (!inPinned) return value;

            const target = pinnedRanges.reduce(
              (closest, r) =>
                Math.abs(r.center - value) < Math.abs(closest - value)
                  ? r.center
                  : closest,
              pinnedRanges[0]?.center ?? 0
            );
            return target;
          },
          duration: { min: 0.15, max: 0.35 },
          delay: 0,
          ease: 'power2.out',
        },
      });
    };

    // Delay to ensure all ScrollTriggers are created
    const timer = setTimeout(setupSnap, 500);

    return () => {
      clearTimeout(timer);
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  return (
    <div className="relative">
      <SEOMeta />
      <Navigation />
      <GrainOverlay />
      <main className="relative">
        <HeroSection />
        <ManifestoSection />
        <CompanyProfileSection />
        <SearchSection />
        <BrandsSection />
        <ProductSpotlightSection />
        <ICImageGallery />
        <QualityAssuranceSection />
        <TextureSection />
        <ShadeRangeSection />
        <FinalStatementSection />
        <ContactSection />
      </main>
    </div>
  );
}

export default App;

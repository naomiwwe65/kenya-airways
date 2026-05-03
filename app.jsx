/* global React, ReactDOM, gsap, ScrollTrigger */
const { useState, useEffect, useRef } = React;

if (window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);
}

/* ============================================
   App + routing
   ============================================ */

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "animationIntensity": 1.0
}/*EDITMODE-END*/;

function App() {
  const [route, setRoute] = useState({ name: 'home', param: null });
  const tweaks = window.useTweaks ? window.useTweaks(TWEAK_DEFAULTS) : [TWEAK_DEFAULTS, () => {}];
  const [tweakState, setTweak] = tweaks;

  // Router
  useEffect(() => {
    window.go = (name, param = null) => {
      setRoute({ name, param });
      window.scrollTo({ top: 0, behavior: 'instant' });
    };
  }, []);

  // Run page transition + scroll animations whenever route changes
  useEffect(() => {
    const intensity = tweakState.animationIntensity || 1;
    const ctx = gsap.context(() => {
      // Page fade-in
      gsap.from('.page.active', {
        opacity: 0,
        duration: 0.5 * intensity + 0.05,
        ease: 'power2.out',
      });

      // Editorial grid tile reveal — staggered
      const tiles = gsap.utils.toArray('#hero-grid .tile');
      if (tiles.length) {
        gsap.set(tiles, { opacity: 0, y: 60 * intensity, scale: 0.96 });
        gsap.to(tiles, {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1.0 * intensity + 0.1,
          stagger: 0.07 * intensity,
          ease: 'power3.out',
          delay: 0.15,
        });
      }

      // Generic .fade-in elements with ScrollTrigger
      gsap.utils.toArray('.fade-in').forEach((el) => {
        if (el.closest('#hero-grid')) return; // handled above
        gsap.fromTo(el,
          { opacity: 0, y: 40 * intensity },
          {
            opacity: 1, y: 0,
            duration: 0.9 * intensity + 0.1,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          }
        );
      });

      // Product card cascade
      const cards = gsap.utils.toArray('.product-card');
      if (cards.length > 1) {
        gsap.fromTo(cards,
          { opacity: 0, y: 30 * intensity },
          {
            opacity: 1, y: 0,
            duration: 0.7 * intensity + 0.1,
            stagger: 0.06 * intensity,
            ease: 'power2.out',
            scrollTrigger: { trigger: cards[0].parentElement, start: 'top 85%', once: true },
          }
        );
      }

      // PDP gallery reveal
      const galleryItems = gsap.utils.toArray('.pdp__gallery > div');
      if (galleryItems.length) {
        gsap.fromTo(galleryItems,
          { opacity: 0, y: 24 * intensity },
          { opacity: 1, y: 0, duration: 0.8 * intensity + 0.1, stagger: 0.1, ease: 'power2.out' }
        );
      }

      // Stats ticker
      gsap.utils.toArray('.about-stat__num').forEach((el) => {
        const text = el.textContent.trim();
        const num = parseFloat(text);
        if (isNaN(num)) return;
        const suffix = text.replace(/[\d.,]/g, '');
        const obj = { v: 0 };
        ScrollTrigger.create({
          trigger: el,
          start: 'top 80%',
          once: true,
          onEnter: () => {
            gsap.to(obj, {
              v: num,
              duration: 1.6 * intensity + 0.1,
              ease: 'power2.out',
              onUpdate: () => { el.textContent = Math.round(obj.v) + suffix; },
            });
          },
        });
      });

      // Refresh in case of layout shift
      ScrollTrigger.refresh();
    });

    return () => ctx.revert();
  }, [route, tweakState.animationIntensity]);

  // Notify host on route change
  useEffect(() => {
    const labels = { home:0, shop:1, pdp:2, cart:3, checkout:4, about:5, account:6 };
    if (labels[route.name] !== undefined) {
      window.parent.postMessage({ slideIndexChanged: labels[route.name] }, '*');
    }
  }, [route]);

  let Page;
  switch (route.name) {
    case 'shop': Page = <window.ShopPage />; break;
    case 'pdp': Page = <window.PdpPage productId={route.param} />; break;
    case 'cart': Page = <window.CartPage />; break;
    case 'checkout': Page = <window.CheckoutPage />; break;
    case 'about': Page = <window.AboutPage />; break;
    case 'account': Page = <window.AccountPage />; break;
    default: Page = <window.HomePage />;
  }

  return (
    <>
      {Page}
      <KaribuTweaks state={tweakState} setTweak={setTweak} />
    </>
  );
}

function KaribuTweaks({ state, setTweak }) {
  const T = window.TweaksPanel;
  const Slider = window.TweakSlider;
  const Section = window.TweakSection;
  if (!T) return null;
  return (
    <T title="Tweaks">
      <Section title="Motion">
        <Slider
          label="Animation intensity"
          value={state.animationIntensity}
          min={0} max={2} step={0.1}
          onChange={(v) => setTweak('animationIntensity', v)}
          format={(v) => v.toFixed(1) + '×'}
        />
        <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', marginTop: 8, lineHeight: 1.5 }}>
          0 = no motion · 1 = default · 2 = exaggerated. Re-navigate any page to replay.
        </p>
      </Section>
    </T>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);

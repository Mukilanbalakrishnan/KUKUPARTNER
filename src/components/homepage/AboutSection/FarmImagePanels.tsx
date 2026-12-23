import { IMAGES } from '../../../data/mockData';

interface PanelSpec {
  id: number;
  left: number;   // % of 1648px
  top: number;    // % of 928px
  width: number;  // % of 1648px
  height: number; // % of 928px
}

// Exact geometry from 1648x928 reference specification
const PANELS: PanelSpec[] = [
  { id: 1, left: 39.26, top: 17.24, width: 8.37, height: 51.51 },
  { id: 2, left: 47.45, top: 19.4, width: 7.16, height: 54.09 },
  { id: 3, left: 54.37, top: 7.22, width: 10.92, height: 67.35 },
  { id: 4, left: 65.11, top: 6.68, width: 14.38, height: 70.69 },
];

const PANORAMA_LEFT = 39.26;
const PANORAMA_TOP = 6.68;
const PANORAMA_WIDTH = 40.23;  // (65.11 + 14.38) - 39.26
const PANORAMA_HEIGHT = 70.69; // max height span

export function FarmImagePanels() {
  return (
    <div className="about-ref-panel-stage" aria-label="Agricultural landscape panels">
      {/* Mobile-only (<=767px) organic leaf-shaped collage */}
      <div className="about-mobile-leaf-collage">
        <img
          src="/leaf/Watercolor%20Green%20Leaf%20Branch-3.webp"
          alt=""
          aria-hidden="true"
          className="about-mobile-collage-sprig about-mobile-collage-sprig--top"
          loading="lazy"
          decoding="async"
        />
        <img
          src="/leaf/Watercolor%20Leafy%20Branch%20with%20Buds-4.webp"
          alt=""
          aria-hidden="true"
          className="about-mobile-collage-sprig about-mobile-collage-sprig--bottom"
          loading="lazy"
          decoding="async"
        />

        <div className="about-mobile-leaf-main">
          <img
            src={IMAGES.partnerFarmer}
            alt="South Indian farmer amidst lush green countryside"
            className="about-mobile-leaf-img"
            loading="lazy"
            decoding="async"
          />
        </div>

        <div className="about-mobile-leaf-sub about-mobile-leaf-sub--crops">
          <img
            src="/photos/image3.webp"
            alt="Healthy green agricultural crops"
            className="about-mobile-leaf-img"
            loading="lazy"
            decoding="async"
          />
        </div>

        <div className="about-mobile-leaf-sub about-mobile-leaf-sub--farm">
          <img
            src="/assets/farm-map/farm-main-tiruppur.webp"
            alt="Scenic sunrise farmland"
            className="about-mobile-leaf-img"
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>

      {PANELS.map((panel) => {
        const imgWidthPct = (PANORAMA_WIDTH / panel.width) * 100;
        const imgHeightPct = (PANORAMA_HEIGHT / panel.height) * 100;
        const imgLeftPct = -((panel.left - PANORAMA_LEFT) / panel.width) * 100;
        const imgTopPct = -((panel.top - PANORAMA_TOP) / panel.height) * 100;

        return (
          <div
            key={panel.id}
            className="about-ref-panel js-about-panel"
            style={{
              left: `${panel.left}%`,
              top: `${panel.top}%`,
              width: `${panel.width}%`,
              height: `${panel.height}%`,
            }}
          >
            <div className="about-ref-panel-thickness" aria-hidden="true" />
            <div className="about-ref-panel-face">
              <div className="about-ref-panel-counter">
                <img
                  src={IMAGES.partnerFarmer}
                  alt={
                    panel.id === 3
                      ? 'South Indian farmer amidst lush green countryside'
                      : 'Continuous agricultural landscape'
                  }
                  className="about-ref-panel-img"
                  style={{
                    maxWidth: 'none',
                    width: `${imgWidthPct}%`,
                    height: `${imgHeightPct}%`,
                    left: `${imgLeftPct}%`,
                    top: `${imgTopPct}%`,
                  }}
                />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

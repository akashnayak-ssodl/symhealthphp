import PageContent from '../components/PageContent.jsx';
import { pageData } from '../data.js';

const campusQuery = 'Symbiosis International University Lavale Pune';
const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(campusQuery)}`;

const nearbyPoints = [
  { place: 'Pune Airport', distance: '25.1 km', route: 'via Sus Road' },
  { place: 'Pune Railway Station', distance: '19.2 km', route: 'via Sus Road' },
  { place: 'Shivajinagar Railway Station & S.T. Stand', distance: '16.5 km', route: 'approximate road distance' },
  { place: 'Symbiosis, Senapati Bapat Road', distance: '15 km', route: 'via Sus Road' },
];

export default function HowToReach() {
  return (
    <PageContent slug="how-to-reach" page={{ ...pageData['how-to-reach'], sections: [] }}>
      <div className="reach-page">
        <section className="reach-venue-card" aria-labelledby="reach-venue-title">
          <div>
            <span className="eyebrow">Conference venue</span>
            <h2 id="reach-venue-title">Symbiosis International (Deemed University)</h2>
            <p>Lavale, Pune 412115, Maharashtra, India</p>
          </div>
          <a className="button button-primary" href={directionsUrl} target="_blank" rel="noopener noreferrer">
            Get directions <span aria-hidden="true">↗</span>
          </a>
        </section>

        <div className="reach-location-grid">
          <section className="reach-distance-panel" aria-labelledby="reach-distances-title">
            <div className="reach-section-heading">
              <span className="eyebrow">Plan your journey</span>
              <h2 id="reach-distances-title">Approximate distances</h2>
              <p>Road distances to the Lavale campus from nearby arrival points.</p>
            </div>
            <ul className="reach-distance-list">
              {nearbyPoints.map((point) => (
                <li className="reach-distance-card" key={point.place}>
                  <span>{point.place}</span>
                  <strong>{point.distance}</strong>
                  <small>{point.route}</small>
                </li>
              ))}
            </ul>
            <p className="reach-distance-note">Direct public transportation to the venue is not available. Check current routes and traffic before travelling.</p>
          </section>

          <section className="reach-map-card" aria-labelledby="reach-map-title">
            <div className="reach-map-heading">
              <div>
                <span className="eyebrow">Campus location</span>
                <h2 id="reach-map-title">Route map to Lavale</h2>
              </div>
              <a className="reach-map-link" href={directionsUrl} target="_blank" rel="noopener noreferrer">
                Open Google Maps <span aria-hidden="true">↗</span>
              </a>
            </div>
            <div className="reach-map-frame">
              <img src="/site-assets/assets/ns1.png" alt="Schematic route map showing Pune Airport and Pune city connections to the Symbiosis Lavale campus" />
            </div>
            <p className="reach-map-caption">Archived route illustration. Use Google Maps for current directions and traffic.</p>
          </section>
        </div>
      </div>
    </PageContent>
  );
}

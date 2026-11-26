import { imageBase, pageData } from '../data.js';
import PageContent from '../components/PageContent.jsx';
import SmartLink from '../components/SmartLink.jsx';

const venueHighlights = [
  { title: "Bird's-eye view", image: '360tour/Birds-Eye-View.jpg', alt: 'Bird’s-eye view of the Lavale campus' },
  { title: 'Vista Point (Helipad)', image: '360tour/Vista-Point.jpg', alt: 'Vista Point at the Lavale campus' },
  { title: 'Convention Hall', image: '360tour/Convention-Hall.jpg', alt: 'Convention Hall at Symbiosis Lavale' },
  { title: 'Auditorium', image: '360tour/Auditorium.jpg', alt: 'Campus auditorium' },
  { title: 'Library', image: '360tour/Library-Ground-Floor.jpg', alt: 'Campus library' },
  { title: 'Swimming Pool', image: '360tour/pool-siu.jpg', alt: 'Campus swimming pool' },
  { title: 'Gymnasium', image: '360tour/Gymnasium.jpg', alt: 'Campus gymnasium' },
  { title: 'Health Centre', image: '360tour/Health-Clinic.jpg', alt: 'Campus health centre' },
  { title: 'Cafeteria', image: '360tour/Symbi-Eat-Cafeteria.jpg', alt: 'Campus cafeteria' },
  { title: 'Campus', image: '360tour/Campus-Tour.jpg', alt: 'View across the campus' },
  { title: 'Hilltop Campus Entrance', image: '360tour/Hilltop-Campus-Entrance.jpg', alt: 'Hilltop entrance to the campus' },
];

export default function Venue() {
  return (
    <PageContent slug="venue" page={{ ...pageData.venue, sections: [] }}>
      <div className="venue-page">
        <section className="venue-profile" aria-labelledby="venue-profile-title">
          <img
            className="venue-profile-image"
            src={`${imageBase}SIU with New Logo.jpg`}
            alt="Symbiosis International (Deemed University), Lavale campus"
            loading="lazy"
            decoding="async"
          />
          <div className="venue-profile-details">
            <div>
              <span className="eyebrow">Venue</span>
              <h2 id="venue-profile-title">Symbiosis International (Deemed University)</h2>
              <p className="venue-address">Lavale, Pune 412115, India</p>
            </div>
            <p className="venue-profile-summary">The SYMHEALTH 2026 venue is set within the university’s Lavale campus, with academic spaces and visitor facilities across the grounds.</p>
            <SmartLink to="/how-to-reach" className="button button-primary">Plan your visit <span aria-hidden="true">→</span></SmartLink>
          </div>
        </section>

        <section className="venue-highlights" aria-labelledby="venue-highlights-title">
          <div className="venue-section-heading">
            <div>
              <span className="eyebrow">On campus</span>
              <h2 id="venue-highlights-title">Venue Highlights</h2>
            </div>
            <p>Explore selected campus views, gathering spaces and visitor amenities.</p>
          </div>
          <div className="venue-highlight-grid">
            {venueHighlights.map((highlight) => (
              <figure className="venue-highlight-card" key={highlight.image}>
                <img
                  src={`${imageBase}${highlight.image}`}
                  alt={highlight.alt}
                  loading="lazy"
                  decoding="async"
                />
                <figcaption>{highlight.title}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      </div>
    </PageContent>
  );
}

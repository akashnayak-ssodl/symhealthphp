import { imageBase, pageData } from '../data.js';
import PageContent from '../components/PageContent.jsx';
import SmartLink from '../components/SmartLink.jsx';

const puneAttractions = [
  {
    name: 'Karla Caves',
    category: 'History',
    description: 'A Buddhist rock-cut cave complex near Lonavala, known for its historic chaitya hall and carved architecture.',
  },
  {
    name: 'Mulshi Dam',
    category: 'Outdoors',
    description: 'A reservoir in Mulshi taluka, surrounded by the Sahyadri hills and forested landscapes west of Pune.',
  },
  {
    name: 'Bund Garden',
    category: 'Green space',
    description: 'A riverside garden beside the Mula-Mutha, offering a quiet pause within the city.',
  },
  {
    name: 'Lal Mahal',
    category: 'History',
    description: 'A reconstructed landmark associated with Chhatrapati Shivaji Maharaj’s early life and Pune’s Maratha history.',
  },
  {
    name: 'Aga Khan Palace',
    category: 'Heritage',
    description: 'A prominent palace and memorial connected to India’s freedom movement and the lives of Mahatma Gandhi and Kasturba Gandhi.',
  },
  {
    name: 'Shaniwar Wada',
    category: 'Heritage',
    description: 'The remains of an 18th-century Peshwa palace-fort, remembered for its role in Pune’s history.',
  },
  {
    name: 'Parvati Hill',
    category: 'Viewpoint',
    description: 'A hilltop temple complex with historic shrines and broad views across Pune.',
  },
  {
    name: 'Film and Television Institute of India',
    category: 'Arts',
    description: 'A film school where students learn from experienced actors, directors and technicians.',
  },
  {
    name: 'Dagdusheth Halwai Ganapati Temple',
    category: 'Culture',
    description: 'A well-known Ganapati temple in central Pune that draws worshippers throughout the year.',
  },
  {
    name: 'Sarasbaug',
    category: 'Green space',
    description: 'A popular city garden centred around the Talyatla Ganapati temple.',
  },
  {
    name: 'Sri Balaji Temple, Narayanpur',
    category: 'Architecture',
    description: 'A temple complex near Narayanpur, outside the city, inspired by the architecture of Tirupati.',
  },
  {
    name: 'Pu La Deshpande Udyan',
    category: 'Green space',
    description: 'A landscaped garden on Sinhagad Road, inspired by the traditional gardens of Okayama, Japan.',
  },
  {
    name: 'Lavasa',
    category: 'Day trip',
    description: 'A planned hill destination by the Western Ghats, roughly 65 km from Pune.',
  },
  {
    name: 'Sinhagad Fort',
    category: 'Outdoors',
    description: 'A hill fort with a deep Maratha history, popular for its trails and views over the surrounding countryside.',
  },
];

export default function AboutPune() {
  return (
    <PageContent slug="about-pune" page={{ ...pageData['about-pune'], sections: [] }}>
      <div className="about-pune-page">
        <section className="pune-overview" aria-labelledby="pune-overview-title">
          <div className="pune-overview-copy">
            <span className="eyebrow">THE CITY</span>
            <h2 id="pune-overview-title">History, culture and contemporary energy</h2>
            <p>
              Set near the Sahyadri range, Pune brings together a rich Maharashtrian
              heritage and the pace of a modern education, technology and industry hub.
            </p>
            <p>
              Its historic landmarks, leafy public spaces and nearby hill country make
              the city a rewarding place to explore beyond the conference campus.
            </p>
            <SmartLink to="/how-to-reach" className="text-link">
              Getting to the Lavale campus <span aria-hidden="true">→</span>
            </SmartLink>
          </div>
          <figure className="pune-overview-photo">
            <img
              src={`${imageBase}banner45.jpg`}
              alt="Green hills and the Symbiosis Lavale campus near Pune"
              loading="lazy"
              decoding="async"
            />
            <figcaption>
              <span>THE CONFERENCE SETTING</span>
              <strong>Lavale · Pune district</strong>
            </figcaption>
          </figure>
        </section>

        <section className="pune-climate" aria-labelledby="pune-climate-title">
          <div>
            <span className="eyebrow">SEASONS AND WEATHER</span>
            <h2 id="pune-climate-title">Pune climate</h2>
            <p>
              At roughly 559 metres above sea level, Pune has warm, sunny summers.
              The official conference guide notes that mornings and evenings can be
              cooler than the daytime. Conditions vary through the year, so check a
              current forecast before travelling.
            </p>
            <a
              className="text-link"
              href="https://mausam.imd.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Check the India Meteorological Department <span aria-hidden="true">↗</span>
            </a>
          </div>
          <aside className="pune-climate-tip">
            <span className="eyebrow">TRAVEL TIP</span>
            <strong>Plan for the season</strong>
            <p>Carry sun protection for bright days and check local conditions before heading into the hills.</p>
          </aside>
        </section>

        <section className="pune-attractions" id="pune-attractions" aria-labelledby="pune-attractions-title">
          <div className="pune-section-heading">
            <div>
              <span className="eyebrow">EXPLORE THE REGION</span>
              <h2 id="pune-attractions-title">Major attractions of Pune</h2>
            </div>
            <p>Historic sites, temples, gardens and hill destinations in and around the city.</p>
          </div>
          <div className="pune-attraction-grid">
            {puneAttractions.map((attraction, index) => (
              <article className="pune-attraction-card" key={attraction.name}>
                <div className="pune-attraction-meta">
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <span>{attraction.category}</span>
                </div>
                <h3>{attraction.name}</h3>
                <p>{attraction.description}</p>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${attraction.name}, Pune`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View location <span aria-hidden="true">↗</span>
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="pune-visit-cta" aria-label="Travel to the SYMHEALTH venue">
          <div>
            <span className="eyebrow">VISITING LAVALE</span>
            <h2>Find your way to the campus.</h2>
            <p>See the venue address, nearby transport hubs and route information.</p>
          </div>
          <SmartLink to="/how-to-reach" className="button button-primary">
            How to reach <span aria-hidden="true">→</span>
          </SmartLink>
        </section>
      </div>
    </PageContent>
  );
}

import { imageBase, pageData } from '../data.js';
import PageContent from '../components/PageContent.jsx';
import SmartLink from '../components/SmartLink.jsx';

const accommodationOptions = [
  { title: 'Single Occupancy', image: 'single-occupancy.jpg', alt: 'Single occupancy accommodation room' },
  { title: 'Twin Sharing', image: 'twin-sharing.jpg', alt: 'Twin-sharing accommodation room' },
  { title: 'Triple Sharing', image: 'triple-sharing.jpg', alt: 'Triple-sharing accommodation room' },
  { title: 'Deluxe Room', image: 'deluxe-room.jpg', alt: 'Deluxe accommodation room' },
  { title: 'Deluxe Room', image: 'deluxe-room-balcony.jpg', alt: 'Deluxe accommodation room with a balcony' },
  { title: 'Deluxe Room', image: 'deluxe-room-balcony-detail.jpg', alt: 'Balcony of a deluxe accommodation room' },
];

export default function WhereToStay() {
  return (
    <PageContent slug="where-to-stay" page={pageData['where-to-stay']}>
      <section className="accommodation-gallery" aria-label="Accommodation examples">
        <div className="accommodation-grid">
          {accommodationOptions.map((option) => (
            <figure className="accommodation-card" key={option.image}>
              <img src={`${imageBase}hostel/${option.image}`} alt={option.alt} loading="lazy" decoding="async" />
              <figcaption>{option.title}</figcaption>
            </figure>
          ))}
        </div>
        <p className="accommodation-note">
          These are archived examples from the SYMHEALTH 2026 site, not a current availability or rate list. For current campus accommodation information, <SmartLink to="/contact-us">contact the university</SmartLink>.
        </p>
      </section>
    </PageContent>
  );
}

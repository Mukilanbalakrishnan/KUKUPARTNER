import { Camera, Leaf } from 'lucide-react';

export function GalleryHeader() {
  return (
    <header className="gallery-ref-header js-gallery-header">
      <div className="gallery-ref-eyebrow-icon" aria-hidden="true">
        <Camera size={24} strokeWidth={1.6} />
        <Leaf size={13} strokeWidth={1.8} className="gallery-ref-eyebrow-leaf" />
      </div>

      <div className="gallery-ref-eyebrow-row">
        <span className="gallery-ref-eyebrow-line" aria-hidden="true" />
        <span className="gallery-ref-eyebrow">MOMENTS FROM THE FARM</span>
        <span className="gallery-ref-eyebrow-line" aria-hidden="true" />
      </div>

      <h2 className="gallery-ref-heading">
        <span>Our Farm </span>
        <em>Gallery</em>
      </h2>

      <p className="gallery-ref-description">
        A visual journey through our farms, practices, people, and real experiences.
      </p>
    </header>
  );
}

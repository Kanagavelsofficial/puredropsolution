import { videos } from '../../data/catalogue.js'
import { useLanguage } from '../../context/useLanguage.js'

export default function VideoGallery({ headingLevel = 'h1' }) {
  const { copy } = useLanguage()
  const Heading = headingLevel

  return (
    <section className="video-section page-section" data-reveal>
      <div className="section-heading">
        <div>
          <span className="eyebrow">FROM FIRST LOOK TO FIRST DROP</span>
          <Heading>{copy.videosTitle}</Heading>
          <p>{copy.videosIntro}</p>
        </div>
        <span className="section-count">01 — 03</span>
      </div>
      <div className="video-grid">
        {videos.map((video, index) => (
          <article className={`video-card video-card-${index + 1}`} key={video.type} data-reveal>
            {video.src ? (
              <video className="video-player" controls preload="metadata" aria-label={video.title}>
                <source src={video.src} type="video/mp4" />
                Your browser does not support video playback.
              </video>
            ) : (
              <div className="video-placeholder" aria-label={`${video.title}: ${copy.comingSoon}`}>
                <span className="video-type">{video.type}</span>
                <span className="play-icon" aria-hidden="true">▶</span>
                <span className="video-duration">{copy.comingSoon}</span>
              </div>
            )}
            <div className="video-copy">
              <span className="video-number">0{index + 1}</span>
              <div><h3>{video.title}</h3><p>{video.description}</p></div>
            </div>
          </article>
        ))}
      </div>
      <p className="video-note">Video placeholders — add your own installation and product clips before publishing.</p>
    </section>
  )
}

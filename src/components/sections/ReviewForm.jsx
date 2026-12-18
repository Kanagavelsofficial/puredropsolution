import { useState } from 'react'
import { useLanguage } from '../../context/useLanguage.js'
import { phone } from '../../data/catalogue.js'
import { WhatsAppIcon } from '../Shared.jsx'

export default function ReviewForm({ headingLevel = 'h1' }) {
  const { copy } = useLanguage()
  const Heading = headingLevel
  const [rating, setRating] = useState(0)
  const [name, setName] = useState('')
  const [review, setReview] = useState('')
  const [error, setError] = useState('')

  function submitReview(event) {
    event.preventDefault()
    if (rating === 0 || !review.trim()) {
      setError(copy.reviewValidation)
      return
    }

    const message = `Hi, I would like to share my review. Name: ${name.trim() || 'Customer'}. Rating: ${rating}/5. Review: ${review.trim()}`
    window.open(
      `https://wa.me/${phone}?text=${encodeURIComponent(message)}`,
      '_blank',
      'noopener,noreferrer',
    )
    setError('')
  }

  return (
    <section className="review-section page-section" data-reveal>
      <div className="section-heading">
        <div>
          <span className="eyebrow">CUSTOMER FEEDBACK</span>
          <Heading>{copy.reviewsTitle}</Heading>
          <p>{copy.reviewsIntro}</p>
        </div>
      </div>
      <div className="review-panel" data-reveal>
        <div className="review-empty">
          <div className="review-empty-icon" aria-hidden="true">✦</div>
          <div>
            <h3>{copy.noReviews}</h3>
            <p>{copy.reviewPrompt}</p>
          </div>
        </div>
        <form className="review-form" onSubmit={submitReview}>
          <fieldset className="rating-picker">
            <legend>{copy.ratingLabel}</legend>
            <div className="rating-stars">
              {[1, 2, 3, 4, 5].map((stars) => (
                <label key={stars} className={rating >= stars ? 'is-selected' : ''}>
                  <input
                    type="radio"
                    name="customer-rating"
                    value={stars}
                    checked={rating === stars}
                    onChange={() => {
                      setRating(stars)
                      setError('')
                    }}
                  />
                  <span aria-hidden="true">★</span>
                  <span className="visually-hidden">{stars} {stars === 1 ? 'star' : 'stars'}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <label>
            {copy.reviewName}
            <input
              type="text"
              value={name}
              onChange={(event) => {
                setName(event.target.value)
                setError('')
              }}
              placeholder={copy.reviewNamePlaceholder}
              maxLength={60}
            />
          </label>
          <label>
            {copy.reviewText}
            <textarea
              value={review}
              onChange={(event) => {
                setReview(event.target.value)
                setError('')
              }}
              placeholder={copy.reviewTextPlaceholder}
              rows={4}
              maxLength={500}
            />
          </label>
          {error && <p className="review-error" role="alert">{error}</p>}
          <button className="btn wa" type="submit">
            <WhatsAppIcon /><span>{copy.shareReview}</span>
          </button>
        </form>
      </div>
    </section>
  )
}

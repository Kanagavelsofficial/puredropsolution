import { useEffect, useRef, useState } from 'react'
import { couponCode, couponFactor, couponPercent, generalWhatsApp, phone, products } from '../../data/catalogue.js'
import { useLanguage } from '../../context/useLanguage.js'
import { PageIntro, WhatsAppIcon } from '../Shared.jsx'
import { formatPrice } from '../../utils/formatPrice.js'

export default function ProductCatalogue({ headingLevel = 'h1' }) {
  const { copy } = useLanguage()
  const [activeProduct, setActiveProduct] = useState(null)
  const [selectedColors, setSelectedColors] = useState({})
  const [couponInput, setCouponInput] = useState('')
  const [couponApplied, setCouponApplied] = useState(false)
  const [couponError, setCouponError] = useState('')
  const dialogRef = useRef(null)
  const viewerRef = useRef(null)
  const viewerRotationRef = useRef({ x: 0, y: 0 })
  const viewerDragRef = useRef(null)
  const couponResultRef = useRef(null)
  const activeColorIndex = activeProduct
    ? (selectedColors[activeProduct.name] ?? 0)
    : 0
  const selectedProductColor = activeProduct?.colors[activeColorIndex]
  const discountedPrice = activeProduct
    ? Math.round(activeProduct.price * couponFactor)
    : 0

  useEffect(() => {
    const dialog = dialogRef.current
    if (activeProduct && dialog && !dialog.open) dialog.showModal()
  }, [activeProduct])

  useEffect(() => {
    if (!couponApplied || !couponResultRef.current) return

    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 'auto'
      : 'smooth'
    couponResultRef.current.scrollIntoView({ behavior, block: 'center' })
  }, [couponApplied])

  function openProduct(product) {
    viewerRotationRef.current = { x: 0, y: 0 }
    viewerDragRef.current = null
    setCouponInput('')
    setCouponApplied(false)
    setCouponError('')
    setActiveProduct(product)
  }

  function selectProductColor(productName, colorIndex) {
    setSelectedColors((current) => (
      current[productName] === colorIndex
        ? current
        : { ...current, [productName]: colorIndex }
    ))
  }

  function setViewerRotation(rotationX, rotationY) {
    const x = Math.max(-18, Math.min(18, rotationX))
    const y = Math.max(-24, Math.min(24, rotationY))
    viewerRotationRef.current = { x, y }
    viewerRef.current?.style.setProperty('--rotation-x', `${x}deg`)
    viewerRef.current?.style.setProperty('--rotation-y', `${y}deg`)
  }

  function resetViewerRotation() {
    viewerDragRef.current = null
    viewerRef.current?.classList.remove('is-dragging')
    setViewerRotation(0, 0)
  }

  function handleViewerPointerDown(event) {
    if (!event.isPrimary || event.button !== 0) return
    if (event.target instanceof Element && event.target.closest('button')) return

    viewerDragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      rotationX: viewerRotationRef.current.x,
      rotationY: viewerRotationRef.current.y,
    }
    event.currentTarget.classList.add('is-dragging')
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  function handleViewerPointerMove(event) {
    const drag = viewerDragRef.current
    if (!drag || drag.pointerId !== event.pointerId) return

    setViewerRotation(
      drag.rotationX - (event.clientY - drag.startY) * 0.35,
      drag.rotationY + (event.clientX - drag.startX) * 0.35,
    )
  }

  function handleViewerPointerEnd(event) {
    if (viewerDragRef.current?.pointerId !== event.pointerId) return
    viewerDragRef.current = null
    event.currentTarget.classList.remove('is-dragging')
  }

  function handleViewerKeyDown(event) {
    const { x, y } = viewerRotationRef.current
    const step = 5

    switch (event.key) {
      case 'ArrowLeft':
        event.preventDefault()
        setViewerRotation(x, y - step)
        break
      case 'ArrowRight':
        event.preventDefault()
        setViewerRotation(x, y + step)
        break
      case 'ArrowUp':
        event.preventDefault()
        setViewerRotation(x + step, y)
        break
      case 'ArrowDown':
        event.preventDefault()
        setViewerRotation(x - step, y)
        break
      case 'Home':
        event.preventDefault()
        resetViewerRotation()
        break
      default:
        break
    }
  }

  function closeDialog() {
    if (dialogRef.current?.open) dialogRef.current.close()
    setActiveProduct(null)
  }

  function applyCoupon() {
    if (couponInput.trim().toUpperCase() === couponCode) {
      setCouponApplied(true)
      setCouponError('')
      return
    }

    setCouponApplied(false)
    setCouponError(copy.couponInvalid)
  }

  const productWhatsApp = activeProduct && selectedProductColor
    ? `https://wa.me/${phone}?text=${encodeURIComponent(
        `Hi, I'm interested in ${activeProduct.name} in ${selectedProductColor.name} colour. ${
          couponApplied
            ? `Coupon ${couponCode} applied. The listed price is ${formatPrice(activeProduct.price)} and the estimated price after ${couponPercent}% off is ${formatPrice(discountedPrice)}. Please confirm.`
            : couponInput.trim()
              ? `Please confirm whether coupon code ${couponInput.trim()} can be applied to the listed price of ${formatPrice(activeProduct.price)}.`
              : `The listed price is ${formatPrice(activeProduct.price)}. Please share available offers.`
        }`,
      )}`
    : generalWhatsApp

  return (
    <>
      <PageIntro
        eyebrow="FIND YOUR PERFECT FIT"
        title={copy.products}
        description={copy.productsIntro}
        headingLevel={headingLevel}
      />
      <section className="prod page-section">
        <div className="grid">
          {products.map((product) => {
            const selectedColorIndex = selectedColors[product.name] ?? 0
            const selectedColor = product.colors[selectedColorIndex]

            return (
              <article className="card machine-card" key={product.name} data-reveal>
                <div className="ph machine-card-image">
                  <img
                    key={`${product.name}-${selectedColorIndex}`}
                    src={selectedColor?.image || product.image}
                    alt={selectedColor
                      ? `${copy.productImageAlt(product.name)} (${selectedColor.name})`
                      : copy.productImageAlt(product.name)}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="machine-image-label" aria-hidden="true">PURE DROP</span>
                </div>
                <div className="bd">
                  <h3>{product.name}</h3>
                  <div className="tag">{product.tag}</div>
                  <ul className="machine-highlights">
                    {product.details.slice(1, 3).map((detail) => (
                      <li key={detail}>{detail}</li>
                    ))}
                  </ul>
                  <div
                    className="dots"
                    role="group"
                    aria-label={`Choose a colour for ${product.name}`}
                  >
                    {product.colors.map((color, index) => (
                      <button
                        key={color.name}
                        type="button"
                        className={selectedColorIndex === index ? 'is-selected' : ''}
                        style={{ '--swatch-colour': color.hex }}
                        title={color.name}
                        aria-label={color.name}
                        aria-pressed={selectedColorIndex === index}
                        onClick={() => selectProductColor(product.name, index)}
                      />
                    ))}
                  </div>
                  <div className="product-price">
                    <span>{copy.priceRange}</span>
                    <strong>{formatPrice(product.price)}</strong>
                  </div>
                  <button className="btn line" type="button" onClick={() => openProduct(product)}>
                    {copy.details}
                  </button>
                </div>
              </article>
            )
          })}
        </div>
        <p className="offer-note">{copy.priceNote}</p>
      </section>

      <dialog
        className="product-dialog"
        ref={dialogRef}
        aria-label={activeProduct ? `${activeProduct.name} details` : 'Machine details'}
        onClick={(event) => {
          if (event.target === dialogRef.current) closeDialog()
        }}
        onClose={() => setActiveProduct(null)}
      >
        <button className="x" type="button" aria-label={copy.close} onClick={closeDialog}>
          &times;
        </button>
        {activeProduct && selectedProductColor && (
          <div className="dl">
            <div
              ref={viewerRef}
              className="pic"
              role="group"
              tabIndex={0}
              aria-label={`${activeProduct.name} interactive image viewer`}
              aria-describedby="product-viewer-instructions"
              onPointerDown={handleViewerPointerDown}
              onPointerMove={handleViewerPointerMove}
              onPointerUp={handleViewerPointerEnd}
              onPointerCancel={handleViewerPointerEnd}
              onLostPointerCapture={handleViewerPointerEnd}
              onKeyDown={handleViewerKeyDown}
            >
              <span className="detail-viewer-hint" aria-hidden="true">DRAG TO ROTATE</span>
              <span id="product-viewer-instructions" className="visually-hidden">
                Drag the image to tilt it. Use the arrow keys to rotate and Home to reset.
              </span>
              <img
                src={selectedProductColor.image || activeProduct.image}
                alt={`${copy.productImageAlt(activeProduct.name)} (${selectedProductColor.name})`}
                draggable="false"
              />
              <span className="detail-image-colour" aria-hidden="true">
                <i style={{ background: selectedProductColor.hex }} />
                {selectedProductColor.name}
              </span>
              <button
                className="detail-viewer-reset"
                type="button"
                aria-label="Reset product image rotation"
                onClick={resetViewerRotation}
              >
                Reset view
              </button>
            </div>
            <div className="info">
              <h3>{activeProduct.name}</h3>
              <div className="detail-price">
                <span>{copy.priceRange}</span>
                <strong className={couponApplied ? 'price-struck' : ''}>
                  {formatPrice(activeProduct.price)}
                </strong>
              </div>
              {couponApplied && (
                <div className="coupon-result" ref={couponResultRef} role="status">
                  <span>{copy.discountedPrice}</span>
                  <strong>{formatPrice(discountedPrice)}</strong>
                  <small>You save {formatPrice(activeProduct.price - discountedPrice)}</small>
                </div>
              )}
              <ul>
                {activeProduct.details.map((detail) => <li key={detail}>{detail}</li>)}
              </ul>
              <h4>{copy.colourOptions}</h4>
              <div className="sw">
                {activeProduct.colors.map((color, index) => (
                  <button
                    key={color.name}
                    type="button"
                    aria-pressed={activeColorIndex === index}
                    onClick={() => selectProductColor(activeProduct.name, index)}
                  >
                    <i style={{ background: color.hex }} />
                    {color.name}
                  </button>
                ))}
              </div>
              <p className="note">{copy.colourNote} {copy.priceNote}</p>
              <div className="coupon-input-group">
                <label htmlFor="coupon-code">{copy.couponPrompt}</label>
                <input
                  id="coupon-code"
                  type="text"
                  value={couponInput}
                  aria-invalid={Boolean(couponError)}
                  aria-describedby="coupon-status"
                  onChange={(event) => {
                    setCouponInput(event.target.value)
                    setCouponApplied(false)
                    setCouponError('')
                  }}
                  placeholder={copy.couponPlaceholder}
                  autoComplete="off"
                  maxLength={40}
                />
                <div className="coupon-apply-row">
                  <button className="btn line" type="button" onClick={applyCoupon}>
                    {copy.applyCoupon}
                  </button>
                  <small
                    id="coupon-status"
                    className={couponError ? 'coupon-error' : ''}
                    role={couponError ? 'alert' : 'status'}
                  >
                    {couponError || (couponApplied ? copy.couponApplied : copy.couponHelp)}
                  </small>
                </div>
              </div>
              <div className="acts">
                <a className="btn wa" href={productWhatsApp} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon /><span>{copy.sendEnquiry}</span>
                </a>
                <a className="btn call" href={`tel:+${phone}`}>{copy.callNow}</a>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </>
  )
}

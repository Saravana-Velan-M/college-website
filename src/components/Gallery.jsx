import { useEffect, useRef, useState } from 'react'
import { GALLERY } from '../data'
import '@fortawesome/fontawesome-free/css/all.min.css'

export default function Gallery() {
	const [open, setOpen] = useState(null) // Photo index, or null when closed
	const closeBtn = useRef(null)
	const lastTile = useRef(null)
	const n = GALLERY.length
	const isOpen = open !== null
	console.log(isOpen)

	useEffect(() => {
		if (!isOpen) return

		const onKey = (e) => {
			if (e.key === 'Escape') setOpen(null)
			if (e.key === 'ArrowRight') setOpen((i) => (i + 1) % n)
			if (e.key === 'ArrowLeft') setOpen((i) => (i - 1 + n) % n)
		}

		document.addEventListener('keydown', onKey)
		const previousOverflow = document.body.style.overflow
		document.body.style.overflow = 'hidden'
		closeBtn.current?.focus()

		return () => {
			document.removeEventListener('keydown', onKey)
			document.body.style.overflow = previousOverflow
			lastTile.current?.focus()
		}
	}, [isOpen, n])

	return (
		<section className="section alt" id="gallery">
			<div className="wrap">
				<h2 className="section-title">Gallery</h2>
				<p className="intro">Photos from around the campus. Click a photo to see it larger.</p>

				<ul className="gallery-grid">
					{GALLERY.map((g, i) => (
						<li key={g.caption}>
							<button
								type="button"
								className="tile"
								onClick={(e) => {
									lastTile.current = e.currentTarget
									setOpen(i)
								}}
							>
								<img src={g.image} alt={g.caption} loading="lazy" />
								<span>{g.caption}</span>
							</button>
						</li>
					))}
				</ul>
			</div>

			{isOpen && (
				<div
					className="lightbox"
					role="dialog"
					aria-modal="true"
					aria-label="Photo viewer"
					onClick={() => setOpen(null)}
				>
					<figure onClick={(e) => e.stopPropagation()}>
						<img src={GALLERY[open].image} alt={GALLERY[open].caption} />
						<figcaption>{GALLERY[open].caption} ({open + 1} of {n})</figcaption>
					</figure>

					{/* Close */}
					<button
						ref={closeBtn}
						type="button"
						className="lb-btn lb-close"
						aria-label="Close"
						onClick={(e) => {
							e.stopPropagation()
							setOpen(null)
						}}
					>
						
						<i className="fa-regular fa-circle-xmark" aria-hidden="true" style={{ fontSize: 32 }} />
					</button>

					{/* Previous photo */}
					<button
						type="button"
						className="lb-btn lb-prev"
						aria-label="Previous photo"
						onClick={(e) => {
							e.stopPropagation()
							setOpen((i) => (i - 1 + n) % n)
						}}
					>
						<i className="fa-solid fa-chevron-left" aria-hidden="true" style={{ fontSize: 24 }} />
					</button>

					{/* Next photo */}
					<button
						type="button"
						className="lb-btn lb-next"
						aria-label="Next photo"
						onClick={(e) => {
							e.stopPropagation()
							setOpen((i) => (i + 1) % n)
						}}
					>
						<i className="fa-solid fa-chevron-right" aria-hidden="true" style={{ fontSize: 24 }} />
					</button>
				</div>
			)}
		</section>
	)
}

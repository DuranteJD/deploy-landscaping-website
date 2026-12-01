import React from 'react'

const ImageSection = () => {
  return (
    <div>
            {/* IMAGES */}
      <section className="">
        {/* "No image open" state. Selecting another radio closes any open modal */}
        <input
          type="radio"
          name="gallery"
          id="g-none"
          className="hidden"
          defaultChecked
        />

        {/* Thumbnails */}
        <div className="grid grid-cols-1 sm:grid-cols-3 h-80">
          <label
            htmlFor="g-1"
            className="group relative block cursor-zoom-in overflow-hidden"
          >
            <img
              src="/lawn-1.webp"
              className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105 sm:aspect-auto sm:h-[300px] md:h-[400px] lg:h-[500px]"
            />
            <div className="absolute inset-0 flex items-end bg-gradient-to-t from-slate-900/80 via-transparent to-transparent p-6 opacity-0 transition duration-300 group-hover:opacity-100">
              <div>
                <span className="badge badge-primary">Landscape design</span>
                <p className="mt-2 font-semibold">Rock garden &amp; walkway</p>
              </div>
            </div>
          </label>

          <label
            htmlFor="g-2"
            className="group relative block cursor-zoom-in overflow-hidden"
          >
            <img
              src="/lawn-2.webp"
              className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105 sm:aspect-auto sm:h-[300px] md:h-[400px] lg:h-[500px]"
            />
            <div className="absolute inset-0 flex items-end bg-gradient-to-t from-slate-900/80 via-transparent to-transparent p-6 opacity-0 transition duration-300 group-hover:opacity-100">
              <div>
                <span className="badge badge-primary">Lawn care</span>
                <p className="mt-2 font-semibold">Striped lawn mowing</p>
              </div>
            </div>
          </label>

          <label
            htmlFor="g-3"
            className="group relative block cursor-zoom-in overflow-hidden"
          >
            <img
              src="/lawn-3.webp"
              className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105 sm:aspect-auto sm:h-[300px] md:h-[400px] lg:h-[500px]"
            />
            <div className="absolute inset-0 flex items-end bg-gradient-to-t from-slate-900/80 via-transparent to-transparent p-6 opacity-0 transition duration-300 group-hover:opacity-100">
              <div>
                <span className="badge badge-primary">Grounds keeping</span>
                <p className="mt-2 font-semibold text-white">
                  Lawn &amp; bed maintenance
                </p>
              </div>
            </div>
          </label>
        </div>

        {/* Modal 1 */}
        <input type="radio" name="gallery" id="g-1" className="modal-toggle" />
        <div className="modal" role="dialog">
          <div className="modal-box max-w-5xl p-0">
            <img src="/lawn-1.webp" className="w-full" />
            <div className="flex items-center justify-between gap-4 p-5">
              <div>
                <span className="badge badge-success">Landscape design</span>
                <p className="mt-2 font-semibold">Rock garden &amp; walkway</p>
              </div>
              <div className="join">
                <label
                  htmlFor="g-3"
                  className="btn join-item"
                  aria-label="Previous photo"
                >
                  ‹
                </label>
                <label
                  htmlFor="g-2"
                  className="btn join-item"
                  aria-label="Next photo"
                >
                  ›
                </label>
              </div>
            </div>
            <label
              htmlFor="g-none"
              className="btn btn-circle btn-sm absolute right-3 top-3"
              aria-label="Close"
            >
              ✕
            </label>
          </div>
          <label className="modal-backdrop" htmlFor="g-none">
            Close
          </label>
        </div>

        {/* Modal 2 */}
        <input type="radio" name="gallery" id="g-2" className="modal-toggle" />
        <div className="modal" role="dialog">
          <div className="modal-box max-w-5xl p-0">
            <img
              src="/lawn-2.webp"
              alt="Home with a freshly mowed striped lawn and mature trees"
              className="w-full"
            />
            <div className="flex items-center justify-between gap-4 p-5">
              <div>
                <span className="badge badge-success">Lawn care</span>
                <p className="mt-2 font-semibold">Striped lawn mowing</p>
              </div>
              <div className="join">
                <label
                  htmlFor="g-1"
                  className="btn join-item"
                  aria-label="Previous photo"
                >
                  ‹
                </label>
                <label
                  htmlFor="g-3"
                  className="btn join-item"
                  aria-label="Next photo"
                >
                  ›
                </label>
              </div>
            </div>
            <label
              htmlFor="g-none"
              className="btn btn-circle btn-sm absolute right-3 top-3"
              aria-label="Close"
            >
              ✕
            </label>
          </div>
          <label className="modal-backdrop" htmlFor="g-none">
            Close
          </label>
        </div>

        {/* Modal 3 */}
        <input type="radio" name="gallery" id="g-3" className="modal-toggle" />
        <div className="modal" role="dialog">
          <div className="modal-box max-w-5xl p-0">
            <img
              src="/lawn-3.webp"
              alt="Neatly mowed lawn with landscaped beds along the walkway"
              className="w-full"
            />
            <div className="flex items-center justify-between gap-4 p-5">
              <div>
                <span className="badge badge-success">Grounds keeping</span>
                <p className="mt-2 font-semibold">Lawn &amp; bed maintenance</p>
              </div>
              <div className="join">
                <label
                  htmlFor="g-2"
                  className="btn join-item"
                  aria-label="Previous photo"
                >
                  ‹
                </label>
                <label
                  htmlFor="g-1"
                  className="btn join-item"
                  aria-label="Next photo"
                >
                  ›
                </label>
              </div>
            </div>
            <label
              htmlFor="g-none"
              className="btn btn-circle btn-sm absolute right-3 top-3"
              aria-label="Close"
            >
              ✕
            </label>
          </div>
          <label className="modal-backdrop" htmlFor="g-none">
            Close
          </label>
        </div>
      </section>
    </div>
  )
}

export default ImageSection

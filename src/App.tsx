const frames = [
  {
    src: "/frames/01-four-flames.jpg",
    alt: "Four flames floating around an ornate golden circle",
  },
  {
    src: "/frames/02-1-impeccable.jpeg",
    alt: "A flame reveals Be Impeccable with Your Word",
    agreement: "agreement-left",
  },
  {
    src: "/frames/02-2-personally.jpeg",
    alt: "A flame reveals Don't Take Anything Personally",
    agreement: "agreement-top",
  },
  {
    src: "/frames/02-3-assumptions.jpeg",
    alt: "A flame reveals Don't Make Assumptions",
    agreement: "agreement-right",
  },
  {
    src: "/frames/02-4-best.jpeg",
    alt: "A flame reveals Always Do Your Best",
    agreement: "agreement-bottom",
  },
  {
    src: "/frames/03-convergence.jpg",
    alt: "Four flames swirl around a luminous sacred circle",
  },
  {
    src: "/frames/04-title.jpg",
    alt: "The Fifth Agreement title revealed in golden light",
  },
];

export default function App() {
  return (
    <main className="film" aria-label="The Fifth Agreement animated sequence">
      <div className="film-grain" aria-hidden="true" />

      <div className="frame-stack">
        {frames.map((frame, index) => (
          <figure
            className={`film-frame film-frame-${index + 1} ${
              frame.agreement ? `agreement-frame ${frame.agreement}` : ""
            }`}
            key={frame.src}
          >
            {frame.agreement ? (
              <>
                <img className="agreement-plate" src={frame.src} alt={frame.alt} />
                <img
                  className="depth-background"
                  src="/layers/waves-background.png"
                  alt=""
                  aria-hidden="true"
                />
                <span className="text-veil" aria-hidden="true" />
                <img
                  className="flame-overlay"
                  src="/layers/flame-overlay.png"
                  alt=""
                  aria-hidden="true"
                />
              </>
            ) : (
              <>
                <img className="scene-image" src={frame.src} alt={frame.alt} />
                {index === frames.length - 1 && (
                  <span className="title-glow" aria-hidden="true" />
                )}
              </>
            )}
          </figure>
        ))}
      </div>

      <div className="transition-vignette" aria-hidden="true" />

      <div className="sequence-markers" aria-hidden="true">
        <span className="sequence-line">
          <i />
        </span>
        <div className="sequence-dots">
          {frames.map((_, index) => (
            <i className={`sequence-dot sequence-dot-${index + 1}`} key={index} />
          ))}
        </div>
      </div>

      <p className="sr-only">
        Four flames awaken and reveal the four agreements in turn. The flames
        converge, and The Fifth Agreement emerges in light.
      </p>
    </main>
  );
}

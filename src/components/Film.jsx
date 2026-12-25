import { useEffect, useRef, useState } from 'react';

const Film = () => {
  const video = useRef(null);
  const [label, setLabel] = useState('Play');

  // Plays once it is on screen, unless the visitor paused it or asked their device for less motion.
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const film = video.current;
    const watcher = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !film.dataset.touched && !film.ended) film.play().catch(() => setLabel('Play'));
      else if (!entry.isIntersecting) film.pause();
    }, { threshold: 0.5 });
    watcher.observe(film);
    return () => watcher.disconnect();
  }, []);

  const toggle = () => {
    const film = video.current;
    film.dataset.touched = 'yes';
    if (film.paused) film.play().catch(() => setLabel('Play'));
    else film.pause();
  };

  return (
    <section className="film" aria-labelledby="film-title">
      <h2 id="film-title">Good work has always carried a name.</h2>
      <p>From a jar in Pompeii to whatever gets made tomorrow. Forty seconds, no sound.</p>
      <div className="screen">
        <video
          ref={video} src="/film.mp4" poster="/film-poster.jpg" width="1920" height="1080" muted playsInline preload="none"
          aria-label="A short film about putting your name on your work. The words are below."
          onPlay={() => setLabel('Pause')} onPause={() => setLabel('Play')} onEnded={() => setLabel('Replay')}
        />
        <button type="button" onClick={toggle}>{label}</button>
      </div>
      <details>
        <summary>The film in words, with sources</summary>
        <p>
          Most work has no name on it. Pompeii, first century: a fish sauce maker,{' '}
          <a href="https://en.wikipedia.org/wiki/Aulus_Umbricius_Scaurus">Umbricius Scaurus</a>, puts his name on the jar.
          Nuremberg, 1498: Albrecht Dürer <a href="https://artmuseum.princeton.edu/collections/objects/12515">signs his prints with two letters</a>.
          London, 1876: a brewer’s red triangle becomes{' '}
          <a href="https://ipo.blog.gov.uk/2026/01/08/the-red-triangle-that-made-history-celebrating-150-years-of-uk-trade-mark-no-1">UK trade mark number one</a>.
          Now anyone can make anything. It all starts to look the same. What stands out is taste, and the name behind it. Put your name on your work.
        </p>
      </details>
    </section>
  );
};

export default Film;

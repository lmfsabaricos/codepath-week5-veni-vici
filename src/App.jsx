import React, { useEffect, useMemo, useState } from "react";

const API = "https://api.thecatapi.com/v1/breeds";
const apiKey = import.meta.env.VITE_CAT_API_KEY;
const rand = (n) => Math.floor(Math.random() * n);

export default function App() {
  const [breeds, setBreeds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ban list
  const [banBreeds, setBanBreeds] = useState(() => new Set());
  const [banOrigins, setBanOrigins] = useState(() => new Set());

  const [current, setCurrent] = useState(null); 
  const [history, setHistory] = useState([]);   

  // fetch data once
  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        setLoading(true);
        const res = await fetch(API, {
          headers: apiKey ? { "x-api-key": apiKey } : {},
        });
        if (!res.ok) throw new Error("Failed to fetch breeds");
        const data = await res.json();
        if (!alive) return;
        setBreeds(data);
        setError("");
      } catch (e) {
        console.error(e);
        setError("Could not load data. Please refresh.");
      } finally {
        if (alive) setLoading(false);
      }
    })();
    return () => {
      alive = false;
    };
  }, []);


  const allowed = useMemo(() => {
    return breeds.filter((b) => {
      const hasImg = b.image && b.image.url;
      const okBreed = !banBreeds.has(b.name);
      const okOrigin = !banOrigins.has(b.origin);
      return hasImg && okBreed && okOrigin;
    });
  }, [breeds, banBreeds, banOrigins]);

  function pickAndShow() {
    if (!allowed.length) {
      setCurrent(null);
      setError("No results left. Clear some bans or click Clear All to reset.");
      return;
    }
    setError("");
    const b = allowed[rand(allowed.length)];
    setCurrent(b);
    setHistory((h) => [
      { img: b.image.url, breed: b.name, origin: b.origin },
      ...h,
    ].slice(0, 8));
  }

  // click pills to add to ban list
  function addBan(type, value) {
    if (!value) return;
    if (type === "breed") {
      setBanBreeds((prev) => new Set(prev).add(value));
    } else if (type === "origin") {
      setBanOrigins((prev) => new Set(prev).add(value));
    }

    setTimeout(() => pickAndShow(), 0);
  }

  // click chips to remove from ban list
  function removeBan(type, value) {
    if (type === "breed") {
      setBanBreeds((prev) => {
        const n = new Set(prev);
        n.delete(value);
        return n;
      });
    } else {
      setBanOrigins((prev) => {
        const n = new Set(prev);
        n.delete(value);
        return n;
      });
    }
  }

  function clearAllBans() {
    setBanBreeds(new Set());
    setBanOrigins(new Set());
  }

  // first render when data ready
  useEffect(() => {
    if (!loading && breeds.length && !current) {
      pickAndShow();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loading, breeds]);

  return (
    <div className="container">
      <header>
        <h1>
          Veni Vici <span className="sub">— discover random cats</span>
        </h1>
        <p className="hint">
          Click attributes (Breed / Origin) to ban them. Click a chip to unban.
        </p>
      </header>

      <main className="grid">
        {/* Current Result Card */}
        <section className="card">
          <div className="img-wrap">
            {current?.image?.url ? (
              <img src={current.image.url} alt={current.name} />
            ) : (
              <div className="skeleton" />
            )}
          </div>

          <div className="meta">
            <Row label="Breed">
              <button
                className="pill clickable"
                onClick={() => addBan("breed", current?.name)}
                disabled={!current}
                title="Ban this breed"
              >
                {current?.name || "—"}
              </button>
            </Row>

            <Row label="Origin">
              <button
                className="pill clickable"
                onClick={() => addBan("origin", current?.origin)}
                disabled={!current}
                title="Ban this origin"
              >
                {current?.origin || "—"}
              </button>
            </Row>

            <Row label="Temperament">
              <span className="value">{current?.temperament || "—"}</span>
            </Row>

            <Row label="Life Span">
              <span className="value">
                {current?.life_span ? `${current.life_span} years` : "—"}
              </span>
            </Row>
          </div>

          <div className="actions">
            <button className="btn" onClick={pickAndShow} disabled={loading}>
              Discover →
            </button>
          </div>

          {!!error && <p className="error">{error}</p>}
        </section>

        {/* Ban List */}
        <section className="card">
          <h2>Ban List</h2>
          <p className="muted">(Click a chip to remove)</p>

          <h3 className="group">Breeds</h3>
          <div className="chips">
            {[...banBreeds].map((val) => (
              <button
                key={`breed-${val}`}
                className="chip"
                onClick={() => removeBan("breed", val)}
                title="Remove"
              >
                {val}
              </button>
            ))}
          </div>

          <h3 className="group">Origins</h3>
          <div className="chips">
            {[...banOrigins].map((val) => (
              <button
                key={`origin-${val}`}
                className="chip"
                onClick={() => removeBan("origin", val)}
                title="Remove"
              >
                {val}
              </button>
            ))}
          </div>

          <div className="actions">
            <button className="btn btn-ghost" onClick={clearAllBans}>
              Clear All
            </button>
          </div>
        </section>

        {/* History (Stretch) */}
        <section className="card history-card">
          <h2>History (this session)</h2>
          <div className="history">
            {history.map((h, i) => (
              <figure className="thumb" key={i}>
                <img src={h.img} alt={h.breed} loading="lazy" />
                <figcaption className="cap">
                  <strong>{h.breed}</strong>
                  <span className="muted">{h.origin}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      </main>

      <footer className="footer">
        <small>
          Data:{" "}
          <a
            href="https://api.thecatapi.com/"
            target="_blank"
            rel="noreferrer"
          >
            The Cat API
          </a>{" "}
          · Built with React + Vite
        </small>
      </footer>
    </div>
  );
}

function Row({ label, children }) {
  return (
    <div className="row">
      <span className="label">{label}</span>
      {children}
    </div>
  );
}

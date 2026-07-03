import { useState } from "react";
import { cards as allCards } from "./words";
import type { Card } from "./words";
import { ui } from "./i18n";
import type { Lang } from "./i18n";
import "./App.css";

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

type StampResult = "known" | "again";

export default function App() {
  const [lang, setLang] = useState<Lang>("de");
  const [deck, setDeck] = useState<Card[]>(() => shuffle(allCards));
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [known, setKnown] = useState<Card[]>([]);
  const [again, setAgain] = useState<Card[]>([]);
  const [stamp, setStamp] = useState<StampResult | null>(null);

  const t = ui[lang];
  const finished = index >= deck.length;
  const current = finished ? null : deck[index];

  function mark(result: StampResult) {
    if (!current || stamp) return;
    setStamp(result);
    window.setTimeout(() => {
      if (result === "known") setKnown((k) => [...k, current]);
      else setAgain((a) => [...a, current]);
      setIndex((i) => i + 1);
      setFlipped(false);
      setStamp(null);
    }, 240);
  }

  function restart() {
    setDeck(shuffle(allCards));
    setIndex(0);
    setFlipped(false);
    setKnown([]);
    setAgain([]);
    setStamp(null);
  }

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <span className="brand-title">{t.title}</span>
          <span className="brand-sub">{t.subtitle}</span>
        </div>
        <div className="langswitch" role="group" aria-label="language">
          <button
            className={lang === "de" ? "active" : ""}
            onClick={() => setLang("de")}
          >
            DE
          </button>
          <button
            className={lang === "en" ? "active" : ""}
            onClick={() => setLang("en")}
          >
            EN
          </button>
        </div>
      </header>

      <main className="stage">
        {current && (
          <>
            <div className="progress">
              <span>
                {t.card} {index + 1} {t.of} {deck.length}
              </span>
              <span className="tag">
                {t.category}: {current.category}
              </span>
            </div>

            <button
              type="button"
              className={`card${flipped ? " is-flipped" : ""}`}
              onClick={() => setFlipped((f) => !f)}
              aria-pressed={flipped}
            >
              <span className="card-inner">
                <span className="card-face card-front">
                  {current.article && (
                    <span className="article">{current.article}</span>
                  )}
                  <span className="word">{current.de}</span>
                  <span className="hint">{t.flip}</span>
                </span>
                <span className="card-face card-back">
                  <span className="word word-en">{current.en}</span>
                </span>
              </span>
            </button>

            {stamp && (
              <div className={`stamp stamp-${stamp}`}>
                {stamp === "known" ? t.known : t.again}
              </div>
            )}

            <div className="controls">
              <button className="btn btn-again" onClick={() => mark("again")}>
                {t.again}
              </button>
              <button className="btn btn-known" onClick={() => mark("known")}>
                {t.known}
              </button>
            </div>
          </>
        )}

        {finished && (
          <div className="summary">
            <p className="summary-title">{t.doneTitle}</p>
            <p className="summary-line">
              <span className="num">{known.length}</span> {t.doneBody}
            </p>
            <p className="summary-line">
              <span className="num">{again.length}</span> {t.doneAgain}
            </p>
            <button className="btn btn-known" onClick={restart}>
              {t.restart}
            </button>
          </div>
        )}
      </main>

      <footer className="piles">
        <div className="pile pile-again">
          <span className="pile-count">{again.length}</span>
          <span className="pile-label">{t.againPile}</span>
        </div>
        <button className="shuffle" onClick={restart}>
          {t.shuffle}
        </button>
        <div className="pile pile-known">
          <span className="pile-count">{known.length}</span>
          <span className="pile-label">{t.knownPile}</span>
        </div>
      </footer>
    </div>
  );
}

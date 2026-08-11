import Link from "next/link";
import './styles/not-found.css'

export default function NotFound() {
  return (
    <main className="not-found" aria-labelledby="not-found-title">
      <div className="not-found-board" aria-hidden="true">
        {Array.from({ length: 64 }, (_, index) => {
          const row = Math.floor(index / 8);
          const column = index % 8;
          const isLightSquare = (row + column) % 2 === 0;

          return <span className={isLightSquare ? "light" : "dark"} key={index} />;
        })}
        <span className="not-found-king">l</span>
      </div>

      <section className="not-found-content">
        <p className="not-found-label">ChessReview</p>
        <p className="not-found-code" aria-hidden="true">404</p>
        <h1 id="not-found-title">This position does not exist.</h1>
        <p className="not-found-description">
          It looks like this page has left the board. Let&apos;s return to a familiar position.
        </p>
        <Link className="not-found-action" href="/">
          Back to the game <span aria-hidden="true">→</span>
        </Link>
      </section>
    </main>
  );
}

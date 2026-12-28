import Hero from "../components/Hero/Hero";
import { events } from "../data/events";

export default function Events() {
    const today = new Date().toLocaleDateString("sv-SE");
    //setter omega 3-dagen som aktiv for nå
    const updatedEvents = events.map((event) =>
        event.slug === "omega-3-dagen"
            ? { ...event, date: today }
            : event
    );
    //
    return (
        <div className="events-page">
            <Hero
                title="Det skjer noe sunt hos oss!"
                description="Se kommende temadager, arrangementer og små overraskelser hos Sunnsykt godt."
                src={`${import.meta.env.BASE_URL}mascot/inspect.webp`}
                alt="Maskoten presenterer kommende arrangementer"
            />

            <section className="events-list">
                <h2>Kommende arrangementer</h2>

                <div className="events-grid">
                    {updatedEvents.map((event) => (
                        <article key={event.id} className="event-card">
                            <img
                                src={`${import.meta.env.BASE_URL}${event.image.replace(/^\//, "")}`}
                                alt={event.title}
                            />

                            <div className="event-content">
                                <span className="event-category">
                                    {event.category}
                                </span>
                                {event.date === today && (
                                    <span className="event-active event-category">Aktiv i dag!</span>
                                )}
                                <h3>{event.title}</h3>
                                <p>{event.description}</p>

                                <time className="event-date" dateTime={event.date}>
                                    {new Date(event.date + "T12:00:00").toLocaleDateString("nb-NO", {
                                        day: "numeric",
                                        month: "long",
                                        year: "numeric"
                                    })}
                                </time>
                            </div>
                        </article>
                    ))}
                </div>
            </section>
        </div>
    );
}
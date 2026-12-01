import { contact, partyWear } from "../content";

function orderLink(item: (typeof partyWear.items)[0]) {
  if (item.orderUrl) return item.orderUrl;
  if (partyWear.orderUrl) return partyWear.orderUrl;
  const wa = partyWear.orderWhatsapp || contact.whatsapp;
  if (!wa) return "";
  const text = encodeURIComponent(
    `Hi Pelumi & Gbenga — I'd like to order: ${item.title} (${item.audience}).\n\nName:\nQuantity:\n`,
  );
  return `https://wa.me/${wa}?text=${text}`;
}

export default function AsoEbi() {
  return (
    <section className="section" id="asoebi">
      <div className="container">
        <header className="section__head section__head--split reveal">
          <div>
            <p className="eyebrow">{partyWear.eyebrow}</p>
            <h2>
              Dress with <em>us</em>
            </h2>
          </div>
          <p className="section__lead">{partyWear.lead}</p>
        </header>

        <div className="wear-grid reveal">
          {partyWear.items.map((item) => {
            const href = orderLink(item);
            return (
              <article className="wear" key={item.id}>
                <div className="wear__accent" style={{ background: item.accent }} aria-hidden />
                <div className="wear__body">
                  <p className="wear__audience">{item.audience}</p>
                  <h3>{item.title}</h3>
                  <p className="wear__note">{item.note}</p>
                  {item.price && <p className="wear__price">{item.price}</p>}
                  {href ? (
                    <a className="btn btn--solid btn--small" href={href} target="_blank" rel="noreferrer">
                      {partyWear.orderLabel}
                    </a>
                  ) : (
                    <span className="chip chip--static">Ordering opens soon</span>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        <p className="wear__foot muted small reveal">
          {partyWear.orderNote}
          {partyWear.deadline ? ` · ${partyWear.deadline}` : ""}
        </p>
      </div>
    </section>
  );
}
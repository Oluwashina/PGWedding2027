import { wedding } from "../content";

export default function Intro() {
  return (
    <section className="intro">
      <div className="container container--narrow">
        <p className="intro__text reveal">{wedding.invitation}</p>

        <dl className="intro__facts reveal">
          <div>
            <dt>When</dt>
            <dd>{wedding.dateLabel}</dd>
          </div>
          <div>
            <dt>Where</dt>
            <dd>{wedding.locationLabel}</dd>
          </div>
          <div>
            <dt>Hashtag</dt>
            <dd>{wedding.hashtag}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

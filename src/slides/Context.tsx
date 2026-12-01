import { AviationIcon, Chapter, imagePath } from '../components/Brochure'
import { CalculatorModels } from '../components/CalculatorModels'
import { Reveal, SlideHeading } from '../components/Slide'
import { departures, references, routeCount } from '../deckData'
import { formatNumber } from '../content'

export function ProblemChapter() {
  return (
    <Chapter
      title="The problem" description="A departure decision can change fuel burn, emissions and the noise communities experience."
      image="air-traffic-controller"
      alt="Illustrative scene of a Saudi air traffic controller working at a console at night"
      theme="city"
    />
  )
}

const priorities = [
  {
    label: 'Efficient departures',
    image: 'sans-report-efficiency',
    reportPage: 83,
    pdfPage: 45,
    report: 'SANS promotes standard departure routes and continuous climbs to improve efficiency.',
  },
  {
    label: 'Lower flight emissions',
    image: 'sans-report-emissions',
    reportPage: 71,
    pdfPage: 39,
    report: 'SANS targets a 30% cut in flight emissions by 2032 through airspace optimisation.',
  },
  {
    label: 'Community noise exposure',
    image: 'sans-report-noise',
    reportPage: 84,
    pdfPage: 45,
    report: 'SANS models noise to assess the effects of proposed airspace and procedure changes.',
  },
] as const

export function DepartureProblem() {
  return (
    <div className="brochure spread">
      <SlideHeading>Why departure routes matter</SlideHeading>
      <Reveal className="departure-volume" delay={0.12}>
        <strong className="display-stat">{formatNumber(310_000)}+</strong>
        <div>
          <p>Flights arriving at and departing Jeddah in 2025</p>
          <a className="source-link" href={references.airportTraffic} target="_blank" rel="noreferrer">
            GASTAT · Air Transport Statistics 2025
          </a>
        </div>
      </Reveal>
      <div className="departure-priorities">
        {priorities.map(({ label, image, reportPage, pdfPage, report }, index) => (
          <Reveal className="departure-priority" delay={0.18 + index * 0.08} key={label}>
            <figure className="priority-excerpt" aria-hidden="true">
              <div className="priority-paper">
                <img src={imagePath(image)} alt="" />
              </div>
            </figure>
            <section className="priority-copy">
              <h2>{label}</h2>
              <p>{report}</p>
              <a
                className="source-link"
                href={references.sustainabilityReport + '#page=' + pdfPage}
                target="_blank"
                rel="noreferrer"
              >
                SANS Sustainability Report 2025 · p. {reportPage} <span aria-hidden="true">↗</span>
              </a>
            </section>
          </Reveal>
        ))}
      </div>
    </div>
  )
}

const terms = [
  ['Fuel to 10,000 ft', 'Fuel burned from takeoff to 10,000 ft, the part of the example climb over the city.'],
  ['Lₐₘₐₓ', 'The highest A-weighted sound level at a ground location during one departure, in dB. The calculator reports exposure above 65 dB.'],
  ['Noise footprint', 'The area where the sound level of one departure exceeds a specified threshold.'],
  ['Modelled', 'An estimate computed using scientific models. The calculator outputs are modelled values.'],
] as const

export function Glossary() {
  return (
    <div className="brochure split glossary">
      <div className="spread-panel panel-navy">
        <SlideHeading>The terms<br />we need</SlideHeading>
        <Reveal delay={0.12}>
          <div className="runway-total"><strong className="display-stat">{routeCount}</strong><span>Jeddah routes<br />in the calculator</span></div>
          <dl className="runway-pairs">
            {departures.runways.map((runway) => (
              <div key={runway}><dt>{runway}</dt><dd>{departures.routesPerRunway} routes</dd></div>
            ))}
          </dl>
        </Reveal>
        <Reveal className="glossary-short" delay={0.21}>
          <dl>
            <div><dt>SID</dt><dd>A standard instrument departure, published with waypoints and altitude constraints.</dd></div>
            <div><dt>Waypoint</dt><dd>A named position with coordinates, such as JN276.</dd></div>
          </dl>
        </Reveal>
      </div>
      <Reveal className="spread-panel glossary-definitions" delay={0.22}>
        <dl>
          {terms.map(([term, definition]) => (
            <div key={term}><dt>{term === 'Lₐₘₐₓ' ? <>L<sub>Amax</sub></> : term}</dt><dd>{definition}</dd></div>
          ))}
        </dl>
      </Reveal>
    </div>
  )
}
export function SFACContext() {
  const sfacDirections = [
    {
      icon: 'route',
      title: 'Airspace Efficiency',
      copy: 'Improving the efficiency of airspace organization and operations.',
    },
    {
      icon: 'carbon',
      title: 'Environmental Performance',
      copy: 'Supporting more environmentally efficient aviation operations.',
    },
    {
      icon: 'grid',
      title: 'Airspace Optimization',
      copy: 'Optimizing airspace structures to accommodate future traffic demands.',
    },
  ] as const

  return (
    <div className="brochure spread sfac-spread">
      <SlideHeading>MASAR and Saudi Future Airspace Concept (SFAC)</SlideHeading>

      <Reveal className="sfac-intro" delay={0.12}>
        <h2>Saudi Future Airspace Concept</h2>
        <p className="body-copy">
          SFAC aims to modernize Saudi airspace to accommodate future air
          traffic demands while enhancing efficiency, capacity, flexibility,
          safety, and environmental performance.
        </p>
      </Reveal>

      <Reveal className="sfac-directions" delay={0.22}>
        <h2>Relevant SFAC Directions</h2>
        <div className="sfac-directions-grid">
          {sfacDirections.map(({ icon, title, copy }) => (
            <section key={title}>
              <AviationIcon name={icon} />
              <h3>{title}</h3>
              <p className="body-copy">{copy}</p>
            </section>
          ))}
        </div>
      </Reveal>
    </div>
  )
}

export function IdeaChapter() {
  return (
    <Chapter
      title="The idea" description="A what-if calculator for departure routes."
      image="control-tower-wireframe"
      alt="Blue wireframe air traffic control tower surrounded by radar rings and two distant airliners"
      theme="runway"
    />
  )
}

const inputs = [
  ['route', 'Departure route (SID) and runway'],
  ['plane', 'Aircraft type'],
  ['calendar', 'Departures per day'],
] as const
export function CalculatorIdea() {
  return (
    <div className="brochure spread calculator-idea">
      <SlideHeading>A what-if calculator for departure routes</SlideHeading>
      <Reveal className="calculator-body" delay={0.14}>
        <figure className="calculator-figure">
          <CalculatorModels icons={inputs.map(([icon]) => icon)} />
          <figcaption className="visual-caption">Illustrative workflow and noise footprint</figcaption>
        </figure>

        <section className="calculator-inputs">
          <h2>You choose</h2>
          <ul>{inputs.map(([icon, text]) => <li key={icon}>{text}</li>)}</ul>
        </section>

        <section className="calculator-engine">
          <h2>MASAR</h2>
          <p>What-if engine</p>
        </section>

        <section className="calculator-outputs">
          <h2>You get</h2>
          <ul>
            <li>Fuel and CO₂ to 10,000&nbsp;ft</li>
            <li>Daily and annual totals</li>
            <li>Noise footprint on the Jeddah map</li>
            <li>Residents and nearest neighbourhoods</li>
          </ul>
        </section>
      </Reveal>
    </div>
  )
}

export function BuiltChapter() {
  return (
    <div className="brochure split built-spread">
      <div className="built-image">
        <Reveal delay={0.1}>
          <img src={imagePath('source-climb')} alt="Source-deck schematic of a departure climb and its illustrative noise footprint" />
          <p className="visual-caption">Departure climb illustration from the MASAR source deck</p>
        </Reveal>
      </div>
      <div className="spread-panel built-copy">
        <SlideHeading>What we built</SlideHeading>
        <Reveal delay={0.22}><p>Calculator and map</p></Reveal>
      </div>
    </div>
  )
}

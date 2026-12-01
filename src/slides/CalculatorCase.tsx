import { SlideLink, imagePath } from '../components/Brochure'
import { Cue, DrawLine, Leader, useIllustrationTime } from '../components/Infographic'
import type { Point } from '../components/Infographic'
import { findings, formatNumber } from '../content'
import { caseCount, departures, references, routeCount } from '../deckData'

const mapFrame = { left: 407, top: 237, width: 1118, height: 1118 * 1080 / 1920 }
const atMapPixel = (x: number, y: number): Point => [
  mapFrame.left + x * mapFrame.width / 1920,
  mapFrame.top + y * mapFrame.height / 1080,
]
const mapAnnotations = [
  { name: 'route', from: 160, points: [atMapPixel(819, 146), [845, 282], [845, 217], [806, 217]] },
  { name: 'climb-outputs', from: 600, points: [atMapPixel(1597, 219), [1272, 364], [1166, 449], [418, 449], [367, 552]] },
  { name: 'south-abhur', from: 1050, points: [atMapPixel(1022, 600), [1084, 586], [1176, 517], [1560, 517]] },
  { name: 'exposure', from: 1510, points: [atMapPixel(1035, 795), [1078, 700], [1177, 618], [1525, 618], [1558, 647]] },
] as const

export function CalculatorCase() {
  const time = useIllustrationTime(2040)
  const { example, aircraft } = departures
  const [a320] = findings.aircraft

  return (
    <div className="infographic case-redesign">
      <header className="infographic-header">
        <h1 id="slide-title" className="slide-title">The calculator today</h1>
      </header>

      <div className="case-exposure-field" aria-hidden="true" />
      <figure className="case-map-frame" style={mapFrame}>
        <img
          src={imagePath('masar-live-scenario')}
          alt="Live Map 2 capture of the A320 departure on 34C ISLAM 2W, with its modelled noise footprint, fuel and CO₂ results"
          width="1920" height="1080"
        />
        <figcaption>Live capture · Map 2 Scenario (what-if)</figcaption>
      </figure>

      <svg className="diagram-overlay case-annotation-lines" viewBox="0 0 1920 1080" aria-hidden="true">
        {mapAnnotations.map(({ name, from, points }) => <Leader key={name} time={time} from={from} points={points} name={name} />)}
        <DrawLine time={time} from={760} to={1070} d="M352 552h15v246h-15" className="annotation-bracket" name="climb-output-bracket" />
      </svg>

      <Cue time={time} from={160} className="case-route-label" name="route">
        <h2>{example.runway} <span>→</span> {example.sid} <span>·</span> {example.aircraft}</h2>
      </Cue>

      <div className="case-inventory">
        <strong>{caseCount}</strong>
        <h2>Precomputed cases</h2>
        <p>{routeCount} routes × {aircraft.length} aircraft</p>
        <p className="case-types">{aircraft.join(' · ')}</p>
      </div>

      <Cue time={time} from={710} className="case-climb-metrics" name="climb-outputs">
        <h2>Climb to {formatNumber(findings.altitudeFt)} ft</h2>
        <dl>
          <div><dt>Modelled fuel</dt><dd>{formatNumber(a320.fuelKg)} <small>kg</small></dd></div>
          <div><dt>Modelled CO₂</dt><dd>{formatNumber(example.co2Kg)} <small>kg</small></dd></div>
        </dl>
      </Cue>

      <Cue time={time} from={1140} className="case-ground-metric" name="south-abhur">
        <h2>{example.neighbourhood}</h2>
        <bdi className="arabic" lang="ar">{example.neighbourhoodArabic}</bdi>
        <p className="case-ground-number">{example.peakDb} <small>dB</small></p>
        <p className="case-ground-label">Modelled peak under the route</p>
      </Cue>

      <Cue time={time} from={1600} className="case-population-metric" name="exposure">
        <p className="case-ground-number">≈{formatNumber(a320.residents)}</p>
        <p className="case-ground-label">Residents within the ≥{findings.noiseThresholdDb} dB contour per departure</p>
      </Cue>

      <div className="case-demo-link"><SlideLink href={references.masarApp}>Open Map 2</SlideLink></div>

      <footer className="infographic-footer case-evidence-footer">
        <p><strong>{example.departuresPerDay} departures a day</strong> · {example.fuelTonnesPerDay} t fuel and {example.co2TonnesPerDay} t CO₂ per day</p>
        <p><strong>Model assumptions</strong> · Exact route following, {findings.assumptions.massPercentMaximum}% of maximum aircraft mass, no wind.</p>
      </footer>
    </div>
  )
}

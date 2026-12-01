import { AviationIcon, SlideLink, imagePath } from '../components/Brochure'
import type { AviationIconName } from '../components/Brochure'
import { Reveal, SlideHeading } from '../components/Slide'
import { references } from '../deckData'

const levers: { icon: AviationIconName; title: string; description: string }[] = [
  {
    icon: 'plane',
    title: 'Fleet',
    description: 'Model the same A320 departures with A320neos.',
  },
  {
    icon: 'route',
    title: 'Runway balance',
    description: 'Shift 20% of 34C narrowbody departures to 34L, keeping the same exit.',
  },
  {
    icon: 'moon',
    title: 'Night shift',
    description: 'Test the noise effect of moving half of night departures to daytime.',
  },
]

export function Dashboard() {
  return (
    <div className="brochure spread dashboard-spread">
      <SlideHeading>The departure dashboard</SlideHeading>
      <div className="dashboard-layout">
        <Reveal delay={0.16}>
          <figure className="copilot-evidence-media">
            <img
              src={imagePath('masar-live-dashboard')}
              width="1920" height="844"
              alt="MASAR Year view with Fleet and Runway balance enabled. The waterfall chart shows modelled climb CO₂ falling from 458 to 428 kilotonnes."
            />
            <figcaption className="visual-caption">Live capture · Year view with Fleet and Runway balance enabled</figcaption>
          </figure>
          <p className="dashboard-result">
            <strong>458 → 428 <small>kt</small></strong>
            <span>Modelled annual CO₂ to 10,000 ft<br />with Fleet and Runway balance</span>
          </p>
        </Reveal>
        <Reveal className="dashboard-copy" delay={0.24}>
          <p className="body-copy">Compare modelled fuel, CO₂ and noise exposure by day, month or year.</p>
          <div className="copilot-capabilities">
            {levers.map(({ icon, title, description }) => (
              <section key={title}>
                <AviationIcon name={icon} />
                <div><h2>{title}</h2><p>{description}</p></div>
              </section>
            ))}
          </div>
          <SlideLink href={references.masarApp}>Open Map 2</SlideLink>
          <p className="visual-caption">Choose Dashboard in Flight mode.</p>
        </Reveal>
      </div>
      <p className="spread-note dashboard-basis">
        Illustrative year based on 2025 traffic at Jeddah. Baseline estimates use departures recorded on 1 October 2026.
      </p>
    </div>
  )
}

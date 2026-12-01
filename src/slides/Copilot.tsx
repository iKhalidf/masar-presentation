import { AviationIcon, SlideLink, imagePath } from '../components/Brochure'
import type { AviationIconName } from '../components/Brochure'
import { Reveal, SlideHeading } from '../components/Slide'
import { references } from '../deckData'

const capabilities: { icon: AviationIconName; title: string; description: string }[] = [
  {
    icon: 'question',
    title: 'Ask about a departure',
    description: 'Use the bar at the bottom of the map to ask about a route, fuel, emissions or noise in Arabic or English.',
  },
  {
    icon: 'report',
    title: 'Trace the figures',
    description: 'Open Details to see how the figures in the answer trace back to model outputs.',
  },
  {
    icon: 'scale',
    title: 'Follow the route on the map',
    description: 'See the highlighted departure alongside its climb profile and scenario results.',
  },
]

export function Copilot() {
  return (
    <div className="brochure spread copilot-overview-spread">
      <SlideHeading>Masar Copilot</SlideHeading>
      <div className="copilot-overview-layout">
        <Reveal className="copilot-overview-copy" delay={0.12}>
          <p className="body-copy">Copilot brings the departure model into the Jeddah map.</p>
          <div className="copilot-capabilities">
            {capabilities.map(({ icon, title, description }) => (
              <section key={title}>
                <AviationIcon name={icon} />
                <div><h2>{title}</h2><p>{description}</p></div>
              </section>
            ))}
          </div>
          <SlideLink href={references.masarApp}>Open the live Copilot</SlideLink>
        </Reveal>
        <Reveal delay={0.19}>
          <figure className="copilot-evidence-media">
            <img
              src={imagePath('masar-live-copilot')}
              width="949" height="553"
              alt="Masar Copilot answering a fuel and CO₂ question for the A320 departure on 34C ISLAM 2W, with a link to model evidence"
            />
            <figcaption className="visual-caption">Live capture · A320 fuel and CO₂ answer with links to model evidence</figcaption>
          </figure>
        </Reveal>
      </div>
    </div>
  )
}

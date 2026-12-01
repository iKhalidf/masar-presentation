import { AviationIcon, SlideLink, imagePath } from '../components/Brochure'
import type { AviationIconName } from '../components/Brochure'
import { Reveal, SlideHeading } from '../components/Slide'
import { references } from '../deckData'

const capabilities: { icon: AviationIconName; title: string; description: string }[] = [
  {
    icon: 'question',
    title: 'Ask about a departure',
    description: 'Start with a question about noise, fuel, a route or a climb. The interface supports Arabic and English.',
  },
  {
    icon: 'report',
    title: 'Trace the figures',
    description: 'Open the tool evidence and see which figures in the answer trace back to model outputs.',
  },
  {
    icon: 'scale',
    title: 'Compare on the Board',
    description: 'Review the modelled scenario and see its noise change on the map.',
  },
]

export function Copilot() {
  return (
    <div className="brochure spread copilot-overview-spread">
      <SlideHeading>Masar Copilot</SlideHeading>
      <div className="copilot-overview-layout">
        <Reveal className="copilot-overview-copy" delay={0.12}>
          <p className="body-copy">Hala’s working prototype brings scenario questions into the Jeddah departure map.</p>
          <div className="copilot-capabilities">
            {capabilities.map(({ icon, title, description }) => (
              <section key={title}>
                <AviationIcon name={icon} />
                <div><h2>{title}</h2><p>{description}</p></div>
              </section>
            ))}
          </div>
          <SlideLink href={references.copilot}>Open the live Copilot</SlideLink>
        </Reveal>
        <Reveal delay={0.19}>
          <figure className="copilot-evidence-media">
            <img
              src={imagePath('copilot-browser-answer')}
              width="1920" height="1080"
              alt="Hala’s live Copilot showing the answer to the night-flight question, its linked scenario evidence, and the noise change on the Jeddah map"
            />
            <figcaption className="visual-caption">Live browser capture · Chat answer and scenario map</figcaption>
          </figure>
        </Reveal>
      </div>
    </div>
  )
}

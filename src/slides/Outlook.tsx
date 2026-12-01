import { SlideLink, imagePath } from '../components/Brochure'
import { Reveal, SlideHeading } from '../components/Slide'
import { references } from '../deckData'

export function Links() {
  return (
    <div className="brochure split links-spread">
      <div className="spread-panel panel-navy links-copy">
        <SlideHeading>Explore<br />the project</SlideHeading>
        <Reveal className="links-list" delay={0.16}>
          <section>
            <SlideLink href={references.masarApp}>Open Map 2 + Copilot</SlideLink>
            <p>Run a scenario, ask Copilot or choose Dashboard in Flight mode.</p>
          </section>
          <section>
            <SlideLink href={references.noiseMap}>Open the 3D noise map</SlideLink>
            <p>Explore modelled noise contours around Jeddah.</p>
          </section>
          <section>
            <SlideLink href={references.projectRepository}>View the MASAR repository</SlideLink>
            <p>Browse the source code, datasets and methods.</p>
          </section>
        </Reveal>
        <p className="visual-caption links-photo-credit">
          Slide 7 photo by <a href="https://commons.wikimedia.org/wiki/File:9H-AZE_B777-31HER_SVA_(AAE)_OEJD.jpg" target="_blank" rel="noreferrer">Naufal Praw</a>
          {' · '}
          <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer">CC BY 4.0</a>
          {' · cropped'}
        </p>
      </div>
      <div className="links-art">
        <Reveal delay={0.2}>
          <img src={imagePath('source-routes')} alt="Source-deck illustration of several departure climbs from the same airport area" />
          <p className="visual-caption">Route comparison illustration from the MASAR source deck</p>
        </Reveal>
      </div>
    </div>
  )
}

export function Commitment() {
  return (
    <div className="brochure commitment-spread">
      <img
        className="commitment-photo"
        src={imagePath('masar-sustainability-close')}
        alt="Illustrative aerial view of a jet climbing above coastal mountains and the Red Sea at dawn"
        width="1672"
        height="941"
      />
      <Reveal className="commitment-club" delay={0.08}>
        <img className="club-logo" src={imagePath('ai-club-off-white')} alt="Artificial Intelligence Club" />
      </Reveal>
      <div className="commitment-copy">
        <SlideHeading>Thank you</SlideHeading>
        <Reveal delay={0.16}>
          <a className="source-link" href={references.sustainabilityReport} target="_blank" rel="noreferrer">
            SANS Commitment to Sustainability <span aria-hidden="true">↗</span>
          </a>
        </Reveal>
      </div>
    </div>
  )
}

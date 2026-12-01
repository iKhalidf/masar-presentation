import { expect, test } from '@playwright/test'
import { mkdir } from 'node:fs/promises'

const benchmarks = [
  [1, 'cover', 'MASAR'],
  [2, 'problem', 'The problem'],
  [3, 'departure-impact', 'Why departure routes matter'],
  [4, 'sfac', 'MASAR and Saudi Future Airspace Concept'],
  [5, 'glossary', 'The terms we need'],
  [6, 'data-sources', 'The data behind MASAR'],
  [7, 'idea', 'The idea'],
  [8, 'what-if', 'A what-if calculator for departure routes'],
  [9, 'workflow', 'How the calculator works'],
  [10, 'build', 'What we built'],
  [11, 'case-study', 'The calculator today'],
  [12, 'findings', 'What the calculator taught us'],
  [13, 'copilot', 'Masar Copilot'],
  [14, 'dashboard', 'The departure dashboard'],
  [15, 'links', 'Explore the project'],
  [16, 'commitment', 'Thank you'],
] as const

test.describe('1920 × 1080 presentation screenshots', () => {
  test.use({ reducedMotion: 'reduce' })

  for (const [number, name, heading] of benchmarks) {
    test('slide ' + number, async ({ page }) => {
      await page.goto((number === 9 ? '/?at=3300' : '/') + '#slide-' + number)
      await expect(page.locator('.nav-count')).toHaveText('Slide ' + number)
      await expect(page.getByRole('heading', { name: new RegExp(heading), level: 1 })).toBeVisible()
      await page.evaluate(async () => {
        await document.fonts.ready
        await Promise.all(Array.from(document.images, (image) => image.decode()))
        await Promise.all(Array.from(document.querySelectorAll('svg image[href]'), (element) => {
          const image = new Image()
          image.src = element.getAttribute('href')!
          return image.decode()
        }))
      })

      const frame = page.locator('.slide-frame')
      expect(await frame.boundingBox()).toEqual({ x: 0, y: 0, width: 1920, height: 1080 })
      const clippedBlocks = await page.locator('.slide').evaluate((slide) => {
        return [...slide.querySelectorAll('h1,h2,h3,p,figure,dl,table,blockquote')].filter((element) => {
          if (element.classList.contains('sr-only')) return false
          const bounds = element.getBoundingClientRect()
          return bounds.top < 0 || bounds.left < 0 || bounds.right > 1920.5 || bounds.bottom > 1080.5
        }).map((element) => element.textContent)
      })
      expect(clippedBlocks).toEqual([])
      if (number === 1) {
        await expect(page.locator('.cover')).not.toContainText(/\p{Script=Arabic}/u)
        const footer = page.locator('.cover-footer')
        await expect(footer).toHaveText('committee of research and development')
        await expect(page.getByRole('img', { name: 'Artificial Intelligence Club' })).toHaveCount(1)
        await expect(footer.getByRole('img', { name: 'Artificial Intelligence Club' })).toHaveAttribute('src', /ai-club-off-white\.webp$/)
      }
      if (number === 3) {
        const priorities = page.locator('.departure-priority')
        await expect(priorities.getByRole('heading', { level: 2 })).toHaveText([
          'Efficient departures', 'Lower flight emissions', 'Community noise exposure',
        ])
        await expect(priorities.locator('.priority-paper img')).toHaveCount(3)
        await expect(priorities.getByRole('link')).toHaveText([
          'SANS Sustainability Report 2025 · p. 83 ↗',
          'SANS Sustainability Report 2025 · p. 71 ↗',
          'SANS Sustainability Report 2025 · p. 84 ↗',
        ])
        await expect(priorities.nth(1)).toContainText('30% cut in flight emissions by 2032')
      }
      if (number === 6) {
        const sources = page.getByRole('list', { name: 'MASAR data layers A1 to A6' })
        await expect(sources.getByRole('listitem')).toHaveCount(6)
        await expect(sources.locator('.data-layer-code')).toHaveText(['A1', 'A2', 'A3', 'A4', 'A5', 'A6'])
        await expect(sources.getByRole('link')).toHaveCount(6)
        await expect(sources.locator('.data-source-logos img')).toHaveCount(7)
        await expect(page.locator('.data-scenario-note')).toContainText('48 what-if scenarios')
        await expect(page.locator('.data-scenario-note')).toContainText('A2 tracks and A4 weather')
      }
      if (number === 9) {
        await expect(page.locator('.workflow-callouts .stage-source')).toHaveText([
          'Map 2', 'eAIP data', 'OpenAP', 'ECAC Doc 29', 'WorldPop',
        ])
        await expect(page.locator('.workflow-factor')).toContainText('3.16')
        await expect(page.locator('[data-effect="residents"]')).toHaveCSS('opacity', '1')
        await expect(page.locator('[data-line="departure-climb"]')).toHaveCSS('stroke', 'rgb(8, 126, 145)')
      }
      if (number === 11) {
        await expect(page.locator('.case-inventory strong')).toHaveText('48')
        await expect(page.locator('.case-route-label')).toContainText('34C → ISLAM 2W · A320')
        await expect(page.locator('.case-map-frame img')).toHaveAttribute('src', /masar-live-scenario\.webp$/)
        await expect(page.locator('.case-climb-metrics dd')).toHaveText(['643 kg', '2,033 kg'])
        await expect(page.locator('.case-ground-metric .case-ground-number')).toHaveText('70 dB')
        await expect(page.locator('.case-population-metric .case-ground-number')).toHaveText('≈39,000')
        await expect(page.locator('.case-evidence-footer')).toContainText('6.4 t fuel and 20 t CO₂')
      }
      if (number === 12) {
        await expect(page.locator('.aircraft-value p')).toHaveText(['643 kg', '≈39,000', '2,673 kg', '≈104,000'])
        await expect(page.locator('.cap-values dd')).toHaveText(['643 kg', '1,229 kg'])
        await expect(page.locator('[data-branch]')).toHaveCount(8)
        await expect(page.locator('[data-line="shared-segment"]')).toHaveCSS('stroke', 'rgb(85, 226, 223)')
        await expect(page.locator('.aircraft-evidence')).toContainText('1 October 2026')
        await expect(page.locator('.findings-evidence-footer')).toContainText('80% of maximum aircraft mass, no wind')
      }
      if (number === 13) {
        await expect(page.getByRole('heading', { level: 2 })).toHaveText([
          'Ask about a departure', 'Trace the figures', 'Follow the route on the map',
        ])
        await expect(page.locator('.copilot-evidence-media img')).toHaveAttribute('src', /masar-live-copilot\.webp$/)
        await expect(page.getByRole('link', { name: 'Open the live Copilot' })).toHaveAttribute('href', /map2-copilot\/$/)
      }
      if (number === 14) {
        await expect(page.getByRole('heading', { level: 2 })).toHaveText(['Fleet', 'Runway balance', 'Night shift'])
        await expect(page.locator('.dashboard-layout img')).toHaveAttribute('src', /masar-live-dashboard\.webp$/)
        await expect(page.locator('.dashboard-basis')).toContainText('Illustrative year')
      }
      if (number === 16) {
        await expect(page.getByRole('img', { name: 'Artificial Intelligence Club' })).toHaveAttribute('src', /ai-club-off-white\.webp$/)
        await expect(page.locator('.commitment-photo')).toHaveAttribute('src', /masar-sustainability-close\.webp$/)
        await expect(page.getByRole('link', { name: 'SANS Commitment to Sustainability' })).toHaveAttribute('href', /sans_esg_2025_en\.pdf$/)
      }
      await mkdir('screenshots', { recursive: true })
      await frame.screenshot({
        path: 'screenshots/slide-' + String(number).padStart(2, '0') + '-' + name + '.png',
        animations: 'disabled',
        style: '.presentation-nav { visibility: hidden !important; }',
      })
    })
  }
})

test('keyboard, navigation buttons, browser history, fullscreen and viewport fit', async ({ page }) => {
  const currentSlide = (number: number) => page.locator('[data-slide="' + number + '"]')
  await page.goto('/')
  await expect(currentSlide(1)).toBeVisible()
  await expect(page.getByRole('button', { name: 'Previous slide' })).toBeDisabled()

  await page.keyboard.press('ArrowRight')
  await expect(currentSlide(2)).toBeVisible()
  await expect(page).toHaveURL(/#slide-2$/)
  await page.getByRole('button', { name: 'Next slide' }).click()
  await expect(currentSlide(3)).toBeVisible()

  await page.goBack()
  await expect(currentSlide(2)).toBeVisible()
  await page.keyboard.press('Home')
  await expect(currentSlide(1)).toBeVisible()
  await page.goto('/#slide-3')
  await expect(currentSlide(3)).toBeVisible()
  for (const number of [4, 5, 6, 7]) {
    await page.keyboard.press('ArrowRight')
    await expect(currentSlide(number)).toBeVisible()
    await expect(page).toHaveURL(new RegExp('#slide-' + number + '$'))
  }
  await page.goto('/#slide-12')
  await expect(currentSlide(12)).toBeVisible()
  await page.keyboard.press('ArrowRight')
  await expect(currentSlide(13)).toBeVisible()
  await expect(page).toHaveURL(/#slide-13$/)
  await page.keyboard.press('ArrowRight')
  await expect(currentSlide(14)).toBeVisible()
  await expect(page).toHaveURL(/#slide-14$/)
  await page.keyboard.press('End')
  await expect(currentSlide(16)).toBeVisible()
  await expect(page.getByRole('button', { name: 'Next slide' })).toBeDisabled()
  await page.keyboard.press('ArrowRight')
  await expect(currentSlide(16)).toBeVisible()
  await page.keyboard.press('PageUp')
  await expect(currentSlide(15)).toBeVisible()
  await expect(page.getByRole('link', { name: 'Open Map 2 + Copilot' })).toHaveAttribute('href', 'https://m40aha.github.io/oejn-noise-population/map2-copilot/')
  await expect(page.getByRole('link', { name: 'Open the 3D noise map' })).toHaveAttribute('href', 'https://m40aha.github.io/oejn-noise-population/map3d/')
  await expect(page.getByRole('link', { name: 'View the MASAR repository' })).toHaveAttribute('href', 'https://github.com/M40aha/oejn-noise-population')

  await page.keyboard.press('f')
  await expect(page.getByRole('button', { name: 'Exit fullscreen' })).toBeVisible()
  await page.getByRole('button', { name: 'Exit fullscreen' }).click()
  await expect(page.getByRole('button', { name: 'Enter fullscreen' })).toBeVisible()

  await page.setViewportSize({ width: 1200, height: 850 })
  await expect.poll(async () => await page.locator('.slide-frame').boundingBox()).toEqual({
    x: 0, y: 87.5, width: 1200, height: 675,
  })
})

test('unambiguous legacy slide links open the renumbered slides', async ({ page }) => {
  for (const [legacyNumber, number] of [['3A', 4], ['4A', 6], ['17', 15], ['18', 16]] as const) {
    await page.goto('/#slide-' + legacyNumber)
    await expect(page).toHaveURL(new RegExp('#slide-' + number + '$'))
    await expect(page.locator('[data-slide="' + number + '"]')).toBeVisible()
  }
})

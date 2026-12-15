import robots from '@/app/robots'
import sitemap from '@/app/sitemap'
import { services } from '@/lib/services'

const SITE = 'https://www.emergence-japan.com'

describe('robots', () => {
  it('allows all crawlers, hides internal routes and points to the sitemap', () => {
    const result = robots()
    const rule = Array.isArray(result.rules) ? result.rules[0] : result.rules
    expect(rule.userAgent).toBe('*')
    expect(rule.allow).toBe('/')
    expect(rule.disallow).toEqual(expect.arrayContaining(['/api/', '/test-form']))
    expect(result.sitemap).toBe(`${SITE}/sitemap.xml`)
  })
})

describe('sitemap', () => {
  const urls = sitemap().map((entry) => entry.url)

  it('includes the home and profile pages', () => {
    expect(urls).toEqual(expect.arrayContaining([SITE, `${SITE}/profile`]))
  })

  it('includes every service page', () => {
    Object.keys(services).forEach((slug) => {
      expect(urls).toContain(`${SITE}/services/${slug}`)
    })
  })

  it('excludes internal pages', () => {
    expect(urls.some((url) => url.includes('test-form') || url.includes('/api/'))).toBe(false)
  })
})

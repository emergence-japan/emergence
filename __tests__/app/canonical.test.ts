import { metadata as privacy } from '@/app/privacy/page'
import { metadata as terms } from '@/app/terms/page'
import { metadata as legal } from '@/app/legal/page'
import { metadata as profile } from '@/app/profile/page'
import { metadata as schoolApplication } from '@/app/school-application/layout'

const SITE = 'https://www.emergence-japan.com'

describe('canonical URLs', () => {
  it.each([
    ['privacy', privacy, `${SITE}/privacy`],
    ['terms', terms, `${SITE}/terms`],
    ['legal', legal, `${SITE}/legal`],
    ['profile', profile, `${SITE}/profile`],
    ['school-application', schoolApplication, `${SITE}/school-application`],
  ])('%s declares its www canonical URL', (_name, meta, expected) => {
    expect(meta.alternates?.canonical).toBe(expected)
  })
})

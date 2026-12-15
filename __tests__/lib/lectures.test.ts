import { summarizeLectures, lectureRecords, lectureSummary } from '@/lib/lectures'

describe('summarizeLectures', () => {
  const records = [
    { organization: 'A商工会', prefecture: '大阪府' },
    { organization: 'B商工会', prefecture: '北海道' },
    { organization: 'A商工会', prefecture: '大阪府' },
    { organization: 'C商工会議所', prefecture: '大阪府' },
  ]

  it('counts sessions, organizations and prefectures', () => {
    const summary = summarizeLectures(records)
    expect(summary.totalSessions).toBe(4)
    expect(summary.organizationCount).toBe(3)
    expect(summary.prefectureCount).toBe(2)
  })

  it('groups by prefecture in north-to-south order with per-organization counts', () => {
    const summary = summarizeLectures(records)
    expect(summary.byPrefecture.map((g) => g.prefecture)).toEqual(['北海道', '大阪府'])
    expect(summary.byPrefecture[1].organizations).toEqual([
      { name: 'A商工会', count: 2 },
      { name: 'C商工会議所', count: 1 },
    ])
  })

  it('does not mutate the input', () => {
    const copy = JSON.parse(JSON.stringify(records))
    summarizeLectures(records)
    expect(records).toEqual(copy)
  })
})

describe('lectureRecords', () => {
  it('uses only full prefecture names', () => {
    const valid = /^(東京都|北海道|(京都|大阪)府|.{2,3}県)$/
    lectureRecords.forEach((r) => expect(r.prefecture).toMatch(valid))
  })

  it('matches the precomputed summary', () => {
    expect(lectureSummary.totalSessions).toBe(lectureRecords.length)
  })
})

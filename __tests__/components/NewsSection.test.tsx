import { render, screen } from '@testing-library/react'
import NewsSection from '@/components/NewsSection'
import { newsData } from '@/lib/news'

describe('NewsSection', () => {
  it('renders the news section heading', () => {
    render(<NewsSection />)
    expect(screen.getByRole('heading', { name: 'News' })).toBeInTheDocument()
  })

  it('renders news items without fetching', () => {
    render(<NewsSection />)
    expect(screen.getByText(/高岡市商工会（富山県）にて/)).toBeInTheDocument()
    expect(screen.getAllByRole('listitem')).toHaveLength(newsData.length)
  })

  it('links items that have a URL', () => {
    render(<NewsSection />)
    const link = screen.getByText(/上梓しました/).closest('a')
    expect(link).toHaveAttribute('href', 'https://amzn.to/3ZqjUIJ')
  })

  it('keeps news sorted newest first', () => {
    const dates = newsData.map((item) => item.date)
    expect(dates).toEqual([...dates].sort().reverse())
  })
})

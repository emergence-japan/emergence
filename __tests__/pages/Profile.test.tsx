import { render, screen } from '@testing-library/react'
import { ProfilePage } from '@/app/profile/ProfilePage'
import { lectureSummary } from '@/lib/lectures'

describe('Profile page', () => {
  it('shows the lecturer name as the main heading', () => {
    render(<ProfilePage />)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('浜田 陽介')
  })

  it('shows confirmed appearance counts with a breakdown', () => {
    render(<ProfilePage />)
    expect(screen.getByText('150')).toBeInTheDocument()
    expect(screen.getByText(/講演 60回以上／企業研修 100回以上/)).toBeInTheDocument()
  })

  it('shows lecture totals derived from the data', () => {
    render(<ProfilePage />)
    expect(screen.getAllByText(/60回以上登壇/).length).toBeGreaterThan(0)
    expect(screen.getAllByText(String(lectureSummary.organizationCount)).length).toBeGreaterThan(0)
  })

  it('lists lecture venues by prefecture', () => {
    render(<ProfilePage />)
    expect(screen.getAllByText('高知県室戸市', { exact: false }).length).toBeGreaterThan(0)
    expect(screen.getByText('南三陸商工会')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: '宮城県' })).toBeInTheDocument()
  })

  it('embeds Person structured data', () => {
    const { container } = render(<ProfilePage />)
    const script = container.querySelector('script[type="application/ld+json"]')
    const data = JSON.parse(script?.innerHTML ?? '{}')
    expect(data['@type']).toBe('Person')
    expect(data.name).toBe('浜田 陽介')
  })

  it('lists both books from the publishing service data', () => {
    render(<ProfilePage />)
    expect(screen.getByRole('heading', { name: /すぐ動けない人のための思考を放つ100項/ })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /自分の頭で考えるコツを教えてください/ })).toBeInTheDocument()
    expect(screen.getAllByRole('link', { name: /Amazon/ })).toHaveLength(2)
  })

  it('presents development work and AI support offerings, not only lectures', () => {
    render(<ProfilePage />)
    expect(screen.getByText('なないろサーカス団（就労継続支援B型）')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /AI導入・推進体制づくり/ })).toHaveAttribute('href', '/services/dx')
    expect(screen.getByText('近代セールス（近代セールス社）')).toBeInTheDocument()
  })

  it('links to the contact form', () => {
    render(<ProfilePage />)
    expect(screen.getByRole('link', { name: /講演・研修のご依頼/ })).toHaveAttribute('href', '/#contact')
  })
})

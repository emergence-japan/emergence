import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import ContactForm from '@/components/ContactForm'
import { HONEYPOT_FIELD } from '@/lib/spamGuard'

describe('ContactForm', () => {
  const fetchMock = jest.fn()

  beforeEach(() => {
    fetchMock.mockReset()
    fetchMock.mockResolvedValue({ ok: true, json: async () => ({ status: 'success' }) })
    global.fetch = fetchMock as unknown as typeof fetch
  })

  it('renders all form fields', () => {
    render(<ContactForm />)
    expect(screen.getByLabelText(/お問い合わせ種別/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/お名前/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/メールアドレス/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/お問い合わせ内容/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /送信/i })).toBeInTheDocument()
  })

  it('shows error messages on invalid submission', async () => {
    render(<ContactForm />)
    fireEvent.click(screen.getByRole('button', { name: /送信/i }))

    await waitFor(() => {
      expect(screen.getByText(/お問い合わせ種別を選択してください/i)).toBeInTheDocument()
      expect(screen.getByText(/お名前を入力してください/i)).toBeInTheDocument()
      expect(screen.getByText(/無効なメールアドレス形式です/i)).toBeInTheDocument()
      expect(screen.getByText(/お問い合わせ内容は10文字以上で入力してください/i)).toBeInTheDocument()
    })
  })

  it('calls onSuccess on valid submission', async () => {
    const handleSuccess = jest.fn()
    render(<ContactForm onSuccess={handleSuccess} />)

    fireEvent.change(screen.getByLabelText(/お問い合わせ種別/i), { target: { value: 'ai_solution' } })
    fireEvent.change(screen.getByLabelText(/お名前/i), { target: { value: '浜田 陽介' } })
    fireEvent.change(screen.getByLabelText(/メールアドレス/i), { target: { value: 'test@example.com' } })
    fireEvent.change(screen.getByLabelText(/お問い合わせ内容/i), { target: { value: 'これはテストメッセージです。10文字以上です。' } })

    fireEvent.click(screen.getByRole('button', { name: /送信/i }))

    await waitFor(() => {
      expect(handleSuccess).toHaveBeenCalledTimes(1)
    }, { timeout: 3000 })

    const sent = JSON.parse(fetchMock.mock.calls[0][1].body)
    expect(sent[HONEYPOT_FIELD]).toBe('')
    expect(typeof sent.startedAt).toBe('number')
  })

  it('includes a honeypot field hidden from users', () => {
    const { container } = render(<ContactForm />)
    const honeypot = container.querySelector(`input[name="${HONEYPOT_FIELD}"]`)
    expect(honeypot).not.toBeNull()
    expect(honeypot).toHaveAttribute('tabindex', '-1')
    expect(honeypot?.closest('[aria-hidden="true"]')).not.toBeNull()
  })

  it('shows a notice declining sales solicitations', () => {
    render(<ContactForm />)
    expect(screen.getByText(/営業・勧誘目的のご連絡はご遠慮ください/)).toBeInTheDocument()
  })
})

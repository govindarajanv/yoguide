// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { Home } from './Home'

describe('Home Mode Toggles', () => {
  const baseProps = {
    day: 'wed' as const,
    today: 'wed' as const,
    onSelectDay: vi.fn(),
    totalSec: 2400,
    dayBenefits: {
      muscles: ['Core', 'Shoulders'],
      calories: 180,
      physiology: ['Muscular strength and endurance', 'Flexibility'],
    },
    checked: 0,
    totalSteps: 49,
    practiceSteps: [],
    guidedStatus: 'idle' as const,
    guidedElapsedMs: 0,
    guidedCalories: 0,
    chairMode: false,
    travelMode: false,
    postMealMode: false,
    travelWarmUp: true,
    onToggleChairMode: vi.fn(),
    onToggleTravelMode: vi.fn(),
    onTogglePostMealMode: vi.fn(),
    onToggleTravelWarmUp: vi.fn(),
    onStartGuided: vi.fn(),
    onStartFrom: vi.fn(),
    onOpenGuided: vi.fn(),
    onResumeGuided: vi.fn(),
    onStart: vi.fn(),
    onOpenToday: vi.fn(),
    onOpenWeek: vi.fn(),
    theme: 'light' as const,
    onToggleTheme: vi.fn(),
  }

  it('renders with chair mode OFF by default and shows existing app', () => {
    render(<Home {...baseProps} />)
    const toggle = screen.getByRole('switch', { name: 'Toggle chair mode' })
    expect(toggle).toBeInTheDocument()
    expect(toggle).toHaveAttribute('aria-checked', 'false')
    expect(screen.getAllByText('OFF')).toHaveLength(3)
    expect(screen.getByText('Wednesday')).toBeInTheDocument()
    expect(screen.getByText('PERSONAL PRACTICE')).toBeInTheDocument()
    expect(screen.getByText('Mat · wall · towel')).toBeInTheDocument()
    expect(screen.getByText('Muscle groups covered today')).toBeInTheDocument()
  })

  it('calls onToggleChairMode when clicking the Chair Yoga toggle', () => {
    const onToggleChairMode = vi.fn()
    render(<Home {...baseProps} onToggleChairMode={onToggleChairMode} />)
    const toggle = screen.getByRole('switch', { name: 'Toggle chair mode' })
    fireEvent.click(toggle)
    expect(onToggleChairMode).toHaveBeenCalledTimes(1)
  })

  it('renders Chair Yoga view when chairMode is true', () => {
    render(
      <Home
        {...baseProps}
        chairMode={true}
        totalSec={1200}
        totalSteps={31}
      />,
    )
    const toggle = screen.getByRole('switch', { name: 'Toggle chair mode' })
    expect(toggle).toHaveAttribute('aria-checked', 'true')
    expect(screen.getByText('ON')).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 1, name: /Chair Yoga/i })).toBeInTheDocument()
    expect(screen.getByText('CHAIR MODE')).toBeInTheDocument()
    expect(screen.getByText('Chair · comfortable clothes')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Chair Yoga activities' })).toBeInTheDocument()
  })

  it('calls onToggleTravelMode when clicking the Travel mode toggle', () => {
    const onToggleTravelMode = vi.fn()
    render(<Home {...baseProps} onToggleTravelMode={onToggleTravelMode} />)
    const toggle = screen.getByRole('switch', { name: 'Toggle travel mode' })
    fireEvent.click(toggle)
    expect(onToggleTravelMode).toHaveBeenCalledTimes(1)
  })

  it('renders Travel mode view when travelMode is true', () => {
    render(<Home {...baseProps} travelMode={true} totalSec={720} totalSteps={6} />)
    const toggle = screen.getByRole('switch', { name: 'Toggle travel mode' })
    expect(toggle).toHaveAttribute('aria-checked', 'true')
    expect(screen.getByRole('heading', { level: 1, name: /Travel mode/i })).toBeInTheDocument()
    expect(screen.getByText('TRAVEL MODE')).toBeInTheDocument()
    expect(screen.getByText('Wall · chair · windowsill')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Travel mode activities' })).toBeInTheDocument()
  })

  it('hides the warm-up toggle outside travel mode', () => {
    render(<Home {...baseProps} />)
    expect(
      screen.queryByRole('switch', { name: 'Toggle travel warm-up' }),
    ).not.toBeInTheDocument()
  })

  it('calls onTogglePostMealMode when clicking the Post-Meal toggle', () => {
    const onTogglePostMealMode = vi.fn()
    render(<Home {...baseProps} onTogglePostMealMode={onTogglePostMealMode} />)
    const toggle = screen.getByRole('switch', { name: 'Toggle post meal mode' })
    fireEvent.click(toggle)
    expect(onTogglePostMealMode).toHaveBeenCalledTimes(1)
  })

  it('renders Post-Meal view when postMealMode is true', () => {
    render(<Home {...baseProps} postMealMode={true} totalSec={2100} totalSteps={5} />)
    const toggle = screen.getByRole('switch', { name: 'Toggle post meal mode' })
    expect(toggle).toHaveAttribute('aria-checked', 'true')
    expect(screen.getByRole('heading', { level: 1, name: /Post-Meal/i })).toBeInTheDocument()
    expect(screen.getByText('POST-MEAL')).toBeInTheDocument()
    expect(screen.getByText('Outdoor or on-the-spot · no equipment')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Post-Meal activities' })).toBeInTheDocument()
  })

  it('calls onToggleTravelWarmUp when clicking the warm-up toggle', () => {
    const onToggleTravelWarmUp = vi.fn()
    render(
      <Home
        {...baseProps}
        travelMode={true}
        onToggleTravelWarmUp={onToggleTravelWarmUp}
      />,
    )
    const toggle = screen.getByRole('switch', { name: 'Toggle travel warm-up' })
    expect(toggle).toHaveAttribute('aria-checked', 'true')
    fireEvent.click(toggle)
    expect(onToggleTravelWarmUp).toHaveBeenCalledTimes(1)
  })
})

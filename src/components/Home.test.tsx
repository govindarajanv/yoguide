// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { Home } from './Home'

describe('Home Mode Segmented Selector', () => {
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
    mode: 'regular' as const,
    travelWarmUp: true,
    onSelectMode: vi.fn(),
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

  it('renders the segmented selector with Regular selected by default', () => {
    render(<Home {...baseProps} />)
    expect(screen.getByRole('radiogroup', { name: 'Practice mode' })).toBeInTheDocument()
    expect(screen.getByRole('radio', { name: /Regular/ })).toHaveAttribute(
      'aria-checked',
      'true',
    )
    expect(screen.getByRole('radio', { name: /Travel/ })).toHaveAttribute('aria-checked', 'false')
    expect(screen.getByRole('radio', { name: /Chair/ })).toHaveAttribute('aria-checked', 'false')
    expect(screen.getByRole('radio', { name: /Post-Meal/ })).toHaveAttribute('aria-checked', 'false')
    expect(screen.getByText('Wednesday')).toBeInTheDocument()
    expect(screen.getByText('PERSONAL PRACTICE')).toBeInTheDocument()
    expect(screen.getByText('Mat · wall · towel')).toBeInTheDocument()
    expect(screen.getByText('Muscle groups covered today')).toBeInTheDocument()
  })

  it('selects Chair mode from the segmented control', () => {
    const onSelectMode = vi.fn()
    render(<Home {...baseProps} onSelectMode={onSelectMode} />)
    fireEvent.click(screen.getByRole('radio', { name: /Chair/ }))
    expect(onSelectMode).toHaveBeenCalledTimes(1)
    expect(onSelectMode).toHaveBeenCalledWith('chair')
  })

  it('renders Chair Yoga view when mode is chair', () => {
    render(<Home {...baseProps} mode="chair" totalSec={1200} totalSteps={31} />)
    expect(screen.getByRole('radio', { name: /Chair/ })).toHaveAttribute('aria-checked', 'true')
    expect(screen.getByRole('heading', { level: 1, name: /Chair Yoga/i })).toBeInTheDocument()
    expect(screen.getByText('CHAIR MODE')).toBeInTheDocument()
    expect(screen.getByText('Chair · comfortable clothes')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Chair Yoga activities' })).toBeInTheDocument()
  })

  it('selects Travel mode from the segmented control', () => {
    const onSelectMode = vi.fn()
    render(<Home {...baseProps} onSelectMode={onSelectMode} />)
    fireEvent.click(screen.getByRole('radio', { name: /Travel/ }))
    expect(onSelectMode).toHaveBeenCalledWith('travel')
  })

  it('renders Travel mode view when mode is travel', () => {
    render(<Home {...baseProps} mode="travel" totalSec={720} totalSteps={6} />)
    expect(screen.getByRole('radio', { name: /Travel/ })).toHaveAttribute('aria-checked', 'true')
    expect(screen.getByRole('heading', { level: 1, name: /Travel mode/i })).toBeInTheDocument()
    expect(screen.getByText('TRAVEL MODE')).toBeInTheDocument()
    expect(screen.getByText('Wall · chair · windowsill')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Travel mode activities' })).toBeInTheDocument()
  })

  it('selects Post-Meal mode from the segmented control', () => {
    const onSelectMode = vi.fn()
    render(<Home {...baseProps} onSelectMode={onSelectMode} />)
    fireEvent.click(screen.getByRole('radio', { name: /Post-Meal/ }))
    expect(onSelectMode).toHaveBeenCalledWith('postmeal')
  })

  it('renders Post-Meal view when mode is postmeal', () => {
    render(<Home {...baseProps} mode="postmeal" totalSec={2100} totalSteps={5} />)
    expect(screen.getByRole('radio', { name: /Post-Meal/ })).toHaveAttribute('aria-checked', 'true')
    expect(screen.getByRole('heading', { level: 1, name: /Post-Meal/i })).toBeInTheDocument()
    expect(screen.getByText('POST-MEAL')).toBeInTheDocument()
    expect(screen.getByText('Outdoor or on-the-spot · no equipment')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Post-Meal activities' })).toBeInTheDocument()
  })

  it('moves selection with arrow keys', () => {
    const onSelectMode = vi.fn()
    render(<Home {...baseProps} onSelectMode={onSelectMode} />)
    const regular = screen.getByRole('radio', { name: /Regular/ })
    fireEvent.keyDown(regular, { key: 'ArrowRight' })
    expect(onSelectMode).toHaveBeenCalledWith('travel')
    fireEvent.keyDown(regular, { key: 'ArrowLeft' })
    expect(onSelectMode).toHaveBeenCalledWith('postmeal')
  })

  it('hides the warm-up toggle outside travel mode', () => {
    render(<Home {...baseProps} />)
    expect(
      screen.queryByRole('switch', { name: 'Toggle travel warm-up' }),
    ).not.toBeInTheDocument()
  })

  it('calls onToggleTravelWarmUp when clicking the warm-up toggle', () => {
    const onToggleTravelWarmUp = vi.fn()
    render(<Home {...baseProps} mode="travel" onToggleTravelWarmUp={onToggleTravelWarmUp} />)
    const toggle = screen.getByRole('switch', { name: 'Toggle travel warm-up' })
    expect(toggle).toHaveAttribute('aria-checked', 'true')
    fireEvent.click(toggle)
    expect(onToggleTravelWarmUp).toHaveBeenCalledTimes(1)
  })
})

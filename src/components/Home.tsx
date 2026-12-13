import { useState, type KeyboardEvent } from 'react'
import type { DayId, PracticeMode, PracticeStep } from '../lib/types'
import type { GuidedStatus } from '../hooks/guidedSessionReducer'
import type { Theme } from '../hooks/useTheme'
import type { DayBenefits } from '../lib/dayBenefits'
import { formatClock } from '../lib/time'
import version from '../../VERSION?raw'
import { ThemeToggle } from './ThemeToggle'
import { BlocksIcon } from './BlocksIcon'
import { PickSessionDialog } from './PickSessionDialog'
import { MuscleMap } from './MuscleMap'
import {
  DAY_IDS,
  DAY_LABELS,
  blocksForDay,
  blocksForPeriodicStretches,
  blocksForPostMeal,
  formatDuration,
  trackForDay,
  trackLabel,
} from '../lib/schedule'

type Props = {
  day: DayId
  today: DayId
  onSelectDay: (day: DayId) => void
  totalSec: number
  dayBenefits: DayBenefits
  checked: number
  totalSteps: number
  practiceSteps: PracticeStep[]
  guidedStatus: GuidedStatus
  guidedElapsedMs: number
  guidedCalories: number
  mode: PracticeMode
  travelWarmUp: boolean
  onSelectMode: (mode: PracticeMode) => void
  onToggleTravelWarmUp: () => void
  onStartGuided: () => void
  onStartFrom: (index: number, round?: number) => void
  onOpenGuided: () => void
  onResumeGuided: () => void
  onStart: () => void
  onOpenToday: () => void
  onOpenWeek: () => void
  theme: Theme
  onToggleTheme: () => void
}

const MODE_SEGMENTS: { id: PracticeMode; label: string; icon: string; title: string }[] = [
  { id: 'regular', label: 'Regular', icon: '🧘', title: 'Daily schedule' },
  { id: 'travel', label: 'Travel', icon: '🧳', title: 'Travel mode — stretch micro-practice for when you are away' },
  { id: 'chair', label: 'Chair', icon: '🪑', title: 'Chair mode — Chair Yoga (~20 min)' },
  { id: 'postmeal', label: 'Post-Meal', icon: '🍽️', title: 'Post-Meal — walk + short strength block after eating' },
]

export function Home({
  day,
  today,
  onSelectDay,
  totalSec,
  dayBenefits,
  checked,
  totalSteps,
  practiceSteps,
  guidedStatus,
  guidedElapsedMs,
  guidedCalories,
  mode,
  travelWarmUp,
  onSelectMode,
  onToggleTravelWarmUp,
  onStartGuided,
  onStartFrom,
  onOpenGuided,
  onResumeGuided,
  onStart,
  onOpenToday,
  onOpenWeek,
  theme,
  onToggleTheme,
}: Props) {
  const chairMode = mode === 'chair'
  const travelMode = mode === 'travel'
  const postMealMode = mode === 'postmeal'
  const track = trackForDay(day)
  const blockCount = postMealMode
    ? blocksForPostMeal().length
    : travelMode
      ? blocksForPeriodicStretches().length
      : chairMode
        ? 2
        : blocksForDay(day).length
  const guidedRunning = ['announcing', 'running', 'stop-confirmation'].includes(guidedStatus)
  const guidedResumable = guidedStatus === 'paused' || guidedStatus === 'saved'
  const guidedComplete = guidedStatus === 'completed'
  const [pickOpen, setPickOpen] = useState(false)
  const canPick = guidedStatus === 'idle' || guidedStatus === 'completed'

  const handleSegmentKeyDown = (event: KeyboardEvent<HTMLButtonElement>, currentId: PracticeMode) => {
    const idx = MODE_SEGMENTS.findIndex((segment) => segment.id === currentId)
    let nextIdx: number | null = null
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      nextIdx = (idx + 1) % MODE_SEGMENTS.length
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      nextIdx = (idx - 1 + MODE_SEGMENTS.length) % MODE_SEGMENTS.length
    }
    if (nextIdx !== null) {
      event.preventDefault()
      onSelectMode(MODE_SEGMENTS[nextIdx]!.id)
    }
  }

  return (
    <section className="home">
      <header className="home-masthead">
        <div className="brand-block">
          <p className="brand">YOGUIDE <span>— Your Yoga Guide</span></p>
          <span className="brand-version">{version.trim()}</span>
        </div>
        <div className="masthead-actions">
          <div className="mode-segmented" role="radiogroup" aria-label="Practice mode">
            {MODE_SEGMENTS.map((segment) => (
              <button
                key={segment.id}
                type="button"
                role="radio"
                aria-checked={mode === segment.id}
                tabIndex={mode === segment.id ? 0 : -1}
                className={`mode-segment ${mode === segment.id ? 'mode-segment-active' : ''}`}
                onClick={() => onSelectMode(segment.id)}
                onKeyDown={(event) => handleSegmentKeyDown(event, segment.id)}
                title={segment.title}
              >
                <span className="mode-toggle-icon">{segment.icon}</span>
                <span className="mode-segment-label">{segment.label}</span>
              </button>
            ))}
          </div>
          {travelMode && (
            <button
              type="button"
              role="switch"
              aria-checked={travelWarmUp}
              aria-label="Toggle travel warm-up"
              className={`mode-toggle ${travelWarmUp ? 'mode-toggle-active' : ''}`}
              onClick={onToggleTravelWarmUp}
              title={
                travelWarmUp
                  ? 'Start Travel mode without the warm-up'
                  : 'Start Travel mode with the daily warm-up'
              }
            >
              <span className="mode-toggle-icon">🔥</span>
              <span className="mode-toggle-label">Warm-up</span>
              <span className={`mode-toggle-badge ${travelWarmUp ? 'badge-on' : 'badge-off'}`}>
                {travelWarmUp ? 'ON' : 'OFF'}
              </span>
            </button>
          )}
          {!chairMode && !travelMode && !postMealMode && (
            <label className="day-select">
              <span className="day-select-label">Practice day</span>
              <select
                value={day}
                onChange={(event) => onSelectDay(event.target.value as DayId)}
                aria-label="Practice day"
              >
                {DAY_IDS.map((d) => (
                  <option key={d} value={d}>
                    {DAY_LABELS[d]}
                    {d === today ? ' (today)' : ''}
                  </option>
                ))}
              </select>
            </label>
          )}
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <span className="week-badge">
            {postMealMode
              ? 'POST-MEAL'
              : travelMode
                ? 'TRAVEL MODE'
                : chairMode
                  ? 'CHAIR MODE'
                  : 'PERSONAL PRACTICE'}
          </span>
        </div>
      </header>
      <div className="home-heading">
        <BlocksIcon count={blockCount} />
        <h1 className="home-title">
          {postMealMode
            ? 'Post-Meal'
            : travelMode
              ? 'Travel mode'
              : chairMode
                ? 'Chair Yoga'
                : DAY_LABELS[day]}
          <span className="home-track">
            {postMealMode
              ? `Post-Meal · ${formatDuration(totalSec).replace('~', '')}`
              : travelMode
                ? `Travel mode · ${formatDuration(totalSec).replace('~', '')}${travelWarmUp ? ' · warm-up on' : ' · stretches only'}`
                : chairMode
                  ? 'Chair Yoga · 20 min'
                  : trackLabel(track)}
          </span>
        </h1>
      </div>
      <section className="guided-hero">
        <span className="eyebrow">Guided session</span>
        <h2>{guidedComplete ? 'Practice complete.' : 'Ready when you are.'}</h2>
        <p>Voice cues, automatic activity timing, and live calorie estimate.</p>

        <div className="hero-metrics">
          <div><span>Duration</span><strong>{formatDuration(totalSec).replace('~', '')}</strong></div>
          <div><span>Activities</span><strong>{totalSteps}</strong></div>
          <div><span>Elapsed</span><strong>{formatClock(guidedElapsedMs)}</strong></div>
          <div><span>Estimated burn</span><strong>{guidedCalories.toFixed(1)} kcal</strong></div>
        </div>

        <div className="hero-actions">
          <button
            type="button"
            className="btn btn-primary hero-play"
            onClick={
              guidedRunning ? onOpenGuided : guidedResumable ? onResumeGuided : onStartGuided
            }
            disabled={guidedComplete}
          >
            <span className="play-icon">▶</span>
            {guidedRunning
              ? 'Return to session'
              : guidedResumable
                ? 'Resume guided session'
                : guidedComplete
                  ? 'Completed'
                  : 'Start guided session'}
          </button>
          <button
            type="button"
            className="btn btn-ghost hero-pick"
            onClick={() => setPickOpen(true)}
            disabled={!canPick || practiceSteps.length === 0}
          >
            Pick your session
          </button>
        </div>
      </section>

      <PickSessionDialog
        open={pickOpen}
        steps={practiceSteps}
        onPick={(index, round) => {
          setPickOpen(false)
          onStartFrom(index, round)
        }}
        onClose={() => setPickOpen(false)}
      />

      <p className="home-meta">{checked}/{totalSteps} activities complete</p>

      <div className="cta-row">
        <button type="button" className="btn btn-ghost" onClick={onStart}>
          Manual practice
        </button>
        <button type="button" className="btn btn-ghost" onClick={onOpenToday}>
          {postMealMode
            ? 'Post-Meal activities'
            : travelMode
              ? 'Travel mode activities'
              : chairMode
                ? 'Chair Yoga activities'
                : "Today's activities"}
        </button>
        {!chairMode && !travelMode && !postMealMode && (
          <button type="button" className="btn btn-ghost" onClick={onOpenWeek}>
            Week
          </button>
        )}
      </div>

      <section className="benefits-block">
        <h2>Muscle groups covered today</h2>
        <MuscleMap steps={practiceSteps} />

        <h2 className="benefits-title-2">Benefits if you complete today's practice</h2>
        <p className="benefits-metabolic">
          Estimated metabolic burn <strong>{dayBenefits.calories.toFixed(0)} kcal</strong> over{' '}
          {formatDuration(totalSec).replace('~', '')}.
        </p>
        <ul className="benefits-list">
          {dayBenefits.physiology.map((benefit) => (
            <li key={benefit}>{benefit}</li>
          ))}
        </ul>
      </section>

      <p className="equip">
        {postMealMode
          ? 'Outdoor or on-the-spot · no equipment'
          : travelMode
            ? 'Wall · chair · windowsill'
            : chairMode
              ? 'Chair · comfortable clothes'
              : 'Mat · wall · towel'}
      </p>
    </section>
  )
}

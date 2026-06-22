import { useState } from 'react'
import tristeImg from './assets/triste.png'
import './App.css'

type View = 1 | 2 | 3 | 4

const HORARIOS = ['12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00']
const PLATOS = ['Hamburguesas', 'Pizza', 'Sushi', 'Pastas', 'Manjar', 'Completos']
const DIAS_ES = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado']
const MESES_ES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre']

function formatFecha(date: Date): string {
  return `${DIAS_ES[date.getDay()]} ${date.getDate()} de ${MESES_ES[date.getMonth()]}`
}

function isSameDay(a: Date, b: Date) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate()
}

function Calendar({ selected, onSelect }: { selected: Date | null; onSelect: (d: Date) => void }) {
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const [calYear, setCalYear] = useState(today.getFullYear())
  const [calMonth, setCalMonth] = useState(today.getMonth())

  const firstDow = new Date(calYear, calMonth, 1).getDay()
  const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate()

  const canGoPrev = calYear > today.getFullYear() || calMonth > today.getMonth()

  const prevMonth = () => {
    if (!canGoPrev) return
    if (calMonth === 0) { setCalMonth(11); setCalYear(y => y - 1) }
    else setCalMonth(m => m - 1)
  }
  const nextMonth = () => {
    if (calMonth === 11) { setCalMonth(0); setCalYear(y => y + 1) }
    else setCalMonth(m => m + 1)
  }

  const cells: (number | null)[] = [...Array(firstDow).fill(null)]
  for (let d = 1; d <= daysInMonth; d++) cells.push(d)

  return (
    <div className="calendar">
      <div className="cal-header">
        <button className="cal-nav" onClick={prevMonth} disabled={!canGoPrev}>‹</button>
        <span className="cal-month">
          {MESES_ES[calMonth].charAt(0).toUpperCase() + MESES_ES[calMonth].slice(1)} {calYear}
        </span>
        <button className="cal-nav" onClick={nextMonth}>›</button>
      </div>
      <div className="cal-weekdays">
        {['Do', 'Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sá'].map(d => <span key={d}>{d}</span>)}
      </div>
      <div className="cal-grid">
        {cells.map((day, i) => {
          if (!day) return <span key={`e${i}`} />
          const date = new Date(calYear, calMonth, day)
          const past = date < today
          const sel = selected && isSameDay(date, selected)
          return (
            <button
              key={day}
              className={`cal-day${past ? ' past' : ''}${sel ? ' selected' : ''}`}
              disabled={past}
              onClick={() => onSelect(date)}
            >
              {day}
            </button>
          )
        })}
      </div>
    </div>
  )
}

function Vista1({ onSi, onNo, showSad }: { onSi: () => void; onNo: () => void; showSad: boolean }) {
  if (showSad) {
    return (
      <div className="vista vista1">
        <img src={tristeImg} alt="triste" className="sad-img" />
        <p className="sad-hint">Yapoh... 🥺</p>
        <div className="btn-row">
          <button className="btn-si" onClick={onSi}>Sí</button>
          <button className="btn-no" onClick={onNo}>No</button>
        </div>
      </div>
    )
  }

  return (
    <div className="vista vista1">
      <h1 className="v1-title">¿Quieres tener<br />una cita conmigo? 🌹</h1>
      <p className="v1-sub">Tengo algo especial planeado para nosotros</p>
      <div className="btn-row">
        <button className="btn-si" onClick={onSi}>Sí</button>
        <button className="btn-no" onClick={onNo}>No</button>
      </div>
    </div>
  )
}

function Vista2({
  selectedDate, onSelectDate,
  selectedTime, onSelectTime,
  onNext,
}: {
  selectedDate: Date | null
  onSelectDate: (d: Date) => void
  selectedTime: string | null
  onSelectTime: (t: string) => void
  onNext: () => void
}) {
  return (
    <div className="vista vista2">
      <h2 className="section-title">Elige el día y la hora</h2>
      <div className="v2-content">
        <Calendar selected={selectedDate} onSelect={onSelectDate} />
        <div className="horarios-section">
          <p className="horarios-label">Horario</p>
          <div className="horarios-grid">
            {HORARIOS.map(h => (
              <button
                key={h}
                className={`horario-btn${selectedTime === h ? ' selected' : ''}`}
                onClick={() => onSelectTime(h)}
              >
                {h}
              </button>
            ))}
          </div>
        </div>
      </div>
      <button className="btn-siguiente" disabled={!selectedDate || !selectedTime} onClick={onNext}>
        Siguiente →
      </button>
    </div>
  )
}

function Vista3({
  selectedDish, onSelectDish, onConfirm,
}: {
  selectedDish: string | null
  onSelectDish: (d: string) => void
  onConfirm: () => void
}) {
  return (
    <div className="vista vista3">
      <h2 className="section-title">¿Qué comeremos?</h2>
      <div className="platos-grid">
        {PLATOS.map(p => (
          <button
            key={p}
            className={`plato-btn${selectedDish === p ? ' selected' : ''}`}
            onClick={() => onSelectDish(p)}
          >
            {p}
          </button>
        ))}
      </div>
      <button className="btn-siguiente" disabled={!selectedDish} onClick={onConfirm}>
        Confirmar cita ❤️
      </button>
    </div>
  )
}

function Vista4({ selectedDate, selectedTime, selectedDish }: {
  selectedDate: Date
  selectedTime: string
  selectedDish: string
}) {
  return (
    <div className="vista vista4">
      <h1 className="v4-title">NOOO YAAA!!</h1>
      <div className="v4-card">
        <p className="v4-item">📅 {formatFecha(selectedDate)}</p>
        <p className="v4-item">🕐 {selectedTime}</p>
        <p className="v4-item">🍽️ {selectedDish}</p>
      </div>
      <p className="v4-msg">nos vemos mi monita ❤️</p>
    </div>
  )
}

function loadState() {
  try {
    const raw = localStorage.getItem('cita')
    if (!raw) return null
    const s = JSON.parse(raw)
    return {
      view: s.view as View,
      selectedDate: s.selectedDate ? new Date(s.selectedDate) : null,
      selectedTime: s.selectedTime as string | null,
      selectedDish: s.selectedDish as string | null,
    }
  } catch {
    return null
  }
}

function App() {
  const saved = loadState()
  const [view, setView] = useState<View>(saved?.view ?? 1)
  const [showSad, setShowSad] = useState(false)
  const [selectedDate, setSelectedDate] = useState<Date | null>(saved?.selectedDate ?? null)
  const [selectedTime, setSelectedTime] = useState<string | null>(saved?.selectedTime ?? null)
  const [selectedDish, setSelectedDish] = useState<string | null>(saved?.selectedDish ?? null)

  function persist(patch: { view?: View; selectedDate?: Date | null; selectedTime?: string | null; selectedDish?: string | null }) {
    const current = loadState() ?? { view: 1, selectedDate: null, selectedTime: null, selectedDish: null }
    const next = { ...current, ...patch }
    localStorage.setItem('cita', JSON.stringify({
      ...next,
      selectedDate: next.selectedDate?.toISOString() ?? null,
    }))
  }

  function handleSetView(v: View) { setView(v); persist({ view: v }) }
  function handleSetDate(d: Date) { setSelectedDate(d); persist({ selectedDate: d }) }
  function handleSetTime(t: string) { setSelectedTime(t); persist({ selectedTime: t }) }
  function handleSetDish(d: string) { setSelectedDish(d); persist({ selectedDish: d }) }

  return (
    <div className="app">
      {view === 1 && (
        <Vista1
          showSad={showSad}
          onSi={() => { setShowSad(false); handleSetView(2) }}
          onNo={() => setShowSad(true)}
        />
      )}
      {view === 2 && (
        <Vista2
          selectedDate={selectedDate}
          onSelectDate={handleSetDate}
          selectedTime={selectedTime}
          onSelectTime={handleSetTime}
          onNext={() => handleSetView(3)}
        />
      )}
      {view === 3 && (
        <Vista3
          selectedDish={selectedDish}
          onSelectDish={handleSetDish}
          onConfirm={() => handleSetView(4)}
        />
      )}
      {view === 4 && selectedDate && selectedTime && selectedDish && (
        <Vista4
          selectedDate={selectedDate}
          selectedTime={selectedTime}
          selectedDish={selectedDish}
        />
      )}
    </div>
  )
}

export default App

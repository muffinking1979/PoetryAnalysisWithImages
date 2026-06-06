import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react'
import './App.css'


const initialPoems = [
  {
    title: "The Road Not Taken",
    author: "Robert Frost",
    layout: "side-by-side",
    lines: [
      "Two roads diverged in a yellow wood,",
      "And sorry I could not travel both",
      "And be one traveler, long I stood",
      "And looked down one as far as I could",
      "To where it bent in the undergrowth;",
      "",
      "Then took the other, as just as fair,",
      "And having perhaps the better claim,",
      "Because it was grassy and wanted wear;",
      "Though as for that the passing there",
      "Had worn them really about the same,",
      "",
      "And both that morning equally lay",
      "In leaves no step had trodden black.",
      "Oh, I kept the first for another day!",
      "Yet knowing how way leads on to way,",
      "I doubted if I should ever come back.",
      "",
      "I shall be telling this with a sigh",
      "Somewhere ages and ages hence:",
      "Two roads diverged in a wood, and I—",
      "I took the one less traveled by,",
      "And that has made all the difference.",
    ],
    comments: [
      {
        text: "The opening image of a 'yellow wood' establishes both the season (autumn) and a sense of transition. Frost uses the fork in the road as an extended metaphor for life's choices.",
        lineNumbers: [1, 2, 3],
      },
      {
        text: "The speaker's careful inspection of both paths suggests indecision, but Frost is actually undercutting this — both roads are 'really about the same.' The choice may be less significant than we imagine.",
        lineNumbers: [4, 5, 9, 10, 11],
      },
      {
        text: "The phrase 'wanting wear' is ambiguous: the path seems less traveled, but the next stanza immediately contradicts this. Frost builds an unreliable narrator into the poem itself.",
        lineNumbers: [8, 9],
      },
      {
        text: "The future tense ('I shall be telling') shows the speaker anticipating how they will mythologize this moment — imposing meaning retroactively, as we all do with defining choices.",
        lineNumbers: [19, 20],
      },
      {
        text: "The famous closing lines are often misread as triumphant. But the 'sigh' in line 19 and the poem's irony suggest Frost is gently mocking the human need to assign grand meaning to arbitrary decisions.",
        lineNumbers: [21, 22, 23],
      },
    ],
  },
  {
    title: "Hope is the Thing with Feathers",
    author: "Emily Dickinson",
    layout: "side-by-side",
    lines: [
      "Hope is the thing with feathers",
      "That perches in the soul,",
      "And sings the tune without the words,",
      "And never stops at all,",
      "",
      "And sweetest in the gale is heard;",
      "And sore must be the storm",
      "That could abash the little bird",
      "That kept so many warm.",
      "",
      "I've heard it in the chillest land,",
      "And on the strangest sea;",
      "Yet, never, in extremity,",
      "It asked a crumb of me.",
    ],
    comments: [
      {
        text: "Dickinson's central metaphor — hope as a bird — works because birds sing persistently and without apparent reason. The image captures hope's irrational, automatic quality.",
        lineNumbers: [1, 2],
      },
      {
        text: "'Sings the tune without the words' is one of Dickinson's most compressed insights: hope has no specific content or object, only a feeling that something good is possible.",
        lineNumbers: [3, 4],
      },
      {
        text: "The counterintuitive claim that hope is 'sweetest in the gale' argues that adversity amplifies rather than silences hope — the bird's song is heard most clearly against the storm.",
        lineNumbers: [6, 7, 8, 9],
      },
      {
        text: "The poem's final turn is its most striking: hope 'never asked a crumb of me.' Unlike human relationships, hope gives unconditionally and requires nothing in return.",
        lineNumbers: [13, 14],
      },
    ],
  },
  {
    title: "Fog",
    author: "Carl Sandburg",
    layout: "side-by-side",
    lines: [
      "The fog comes",
      "on little cat feet.",
      "",
      "It sits looking",
      "over harbor and city",
      "on silent haunches",
      "and then moves on.",
    ],
    comments: [
      {
        text: "At only six lines, 'Fog' is a masterclass in compression. Sandburg achieves a complete metaphor — fog as cat — with no wasted words, demonstrating that brevity can be its own form of power.",
        lineNumbers: [1, 2],
      },
      {
        text: "The cat metaphor works on multiple levels: cats are silent, mysterious, and independent. They arrive and depart on their own terms, just as fog does.",
        lineNumbers: [2],
      },
      {
        text: "'Sitting' and 'looking' give the fog agency and intention. It observes the city before deciding to leave — Sandburg elevates weather into a thinking, choosing entity.",
        lineNumbers: [4, 5, 6],
      },
      {
        text: "The poem ends with 'moves on' — the same casual, unhurried departure of a cat. The fog leaves no trace and makes no announcement, which itself carries meaning about the transience of all things.",
        lineNumbers: [7],
      },
    ],
  },
]

const studentName = "Alex Johnson"

const FADE_MS = 300

// Smooth-scroll a container to a target scrollTop using ease-in-out cubic.
// Returns a cancel function so an in-progress animation can be interrupted cleanly.
function smoothScrollTo(el, targetTop, duration = 700) {
  const start = el.scrollTop
  const distance = targetTop - start
  if (Math.abs(distance) < 1) return () => {}
  const startTime = performance.now()
  let rafId

  function step(now) {
    const t = Math.min((now - startTime) / duration, 1)
    const ease = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
    el.scrollTop = start + distance * ease
    if (t < 1) rafId = requestAnimationFrame(step)
  }

  rafId = requestAnimationFrame(step)
  return () => cancelAnimationFrame(rafId)
}

// ── Layout preview SVGs ─────────────────────────────────────────

function SideBySidePreview({ active }) {
  const border = active ? '#c4a030' : '#d4d0c8'
  const bg = active ? '#fffbf0' : '#f5f3ee'
  const lineL = active ? '#b8a88a' : '#d0ccc4'
  const lineR = active ? '#c4a030' : '#d0ccc4'
  const hlL   = active ? '#fde99a' : '#e8e5df'
  return (
    <svg viewBox="0 0 220 130" xmlns="http://www.w3.org/2000/svg" className="layout-preview-svg">
      {/* outer frame */}
      <rect x="1" y="1" width="218" height="128" rx="6" fill={bg} stroke={border} strokeWidth="1.5"/>
      {/* divider */}
      <line x1="110" y1="1" x2="110" y2="129" stroke={border} strokeWidth="1"/>
      {/* left col label */}
      <text x="14" y="16" fontSize="7" fill={active ? '#a07820' : '#aaa'} fontFamily="Georgia,serif" fontStyle="italic">Poem</text>
      {/* poem lines — left */}
      {[24,32,40,48,56,64].map((y, i) => (
        <rect key={i} x="14" y={y} width={i === 2 ? 60 : i === 4 ? 55 : 75} height="5" rx="2"
          fill={i === 1 || i === 2 ? hlL : lineL}/>
      ))}
      {/* right col label */}
      <text x="118" y="16" fontSize="7" fill={active ? '#a07820' : '#aaa'} fontFamily="sans-serif">Comments</text>
      {/* comment cards — right */}
      <rect x="118" y="22" width="88" height="28" rx="3" fill={active ? '#fff' : '#eceae4'} stroke={lineR} strokeWidth="1.5"/>
      <rect x="121" y="26" width="40" height="4" rx="2" fill={lineR} opacity="0.6"/>
      <rect x="121" y="33" width="80" height="3" rx="2" fill={lineR} opacity="0.35"/>
      <rect x="121" y="39" width="65" height="3" rx="2" fill={lineR} opacity="0.35"/>
      <rect x="118" y="56" width="88" height="28" rx="3" fill={active ? '#fffbf0' : '#eceae4'} stroke={active ? '#e0c87a' : '#d4d0c8'} strokeWidth="1"/>
      <rect x="121" y="60" width="40" height="4" rx="2" fill={active ? '#e0c87a' : '#d0ccc4'} opacity="0.5"/>
      <rect x="121" y="67" width="80" height="3" rx="2" fill={lineL} opacity="0.3"/>
      <rect x="121" y="73" width="55" height="3" rx="2" fill={lineL} opacity="0.3"/>
    </svg>
  )
}

function ScrollRevealPreview({ active }) {
  const border = active ? '#c4a030' : '#d4d0c8'
  const bg = active ? '#fffbf0' : '#f5f3ee'
  const lineC = active ? '#b8a88a' : '#d0ccc4'
  const accent = active ? '#c4a030' : '#bbb'
  return (
    <svg viewBox="0 0 220 130" xmlns="http://www.w3.org/2000/svg" className="layout-preview-svg">
      <rect x="1" y="1" width="218" height="128" rx="6" fill={bg} stroke={border} strokeWidth="1.5"/>
      {/* center poem column */}
      <rect x="75" y="1" width="70" height="128" fill="rgba(0,0,0,0.018)"/>
      {/* title */}
      <rect x="82" y="13" width="56" height="6" rx="3" fill={active ? '#c4a030' : '#c8c4bc'} opacity="0.55"/>
      {/* poem lines — two highlighted */}
      {[25,32,39,46,53,60,68,75].map((y, i) => (
        <rect key={i} x="80" y={y} width={[55,45,58,38,52,42,55,30][i]} height="4" rx="2"
          fill={i === 2 || i === 3 ? '#fde99a' : lineC} opacity="0.8"/>
      ))}
      {/* left comment card */}
      <rect x="5" y="36" width="63" height="54" rx="5" fill={active ? '#fff' : '#eceae4'} stroke={border} strokeWidth="1.2"/>
      <rect x="62" y="36" width="3" height="54" rx="1.5" fill={accent} opacity="0.7"/>
      <rect x="9" y="44" width="44" height="4" rx="2" fill={accent} opacity="0.5"/>
      <rect x="9" y="52" width="50" height="3" rx="2" fill={lineC} opacity="0.45"/>
      <rect x="9" y="59" width="45" height="3" rx="2" fill={lineC} opacity="0.45"/>
      <rect x="9" y="66" width="38" height="3" rx="2" fill={lineC} opacity="0.45"/>
      {/* right comment card — ghosted (next comment) */}
      <rect x="152" y="36" width="63" height="54" rx="5" fill={active ? '#fffbf0' : '#eceae4'}
        stroke={active ? '#e0c87a' : '#d4d0c8'} strokeWidth="1" opacity="0.35"/>
      {/* progress dots */}
      <circle cx="96" cy="115" r="3.5" fill={accent}/>
      <circle cx="108" cy="115" r="3" fill={active ? '#e0d8c0' : '#d4d0c8'}/>
      <circle cx="120" cy="115" r="3" fill={active ? '#e0d8c0' : '#d4d0c8'}/>
    </svg>
  )
}

function AnnotatedPreview({ active }) {
  const border = active ? '#c4a030' : '#d4d0c8'
  const bg = active ? '#fffbf0' : '#f5f3ee'
  const lineC = active ? '#b8a88a' : '#d0ccc4'
  const accent = active ? '#c4a030' : '#bbb'
  return (
    <svg viewBox="0 0 220 130" xmlns="http://www.w3.org/2000/svg" className="layout-preview-svg">
      {/* outer frame */}
      <rect x="1" y="1" width="218" height="128" rx="6" fill={bg} stroke={border} strokeWidth="1.5"/>
      {/* centered column guide */}
      <rect x="30" y="1" width="160" height="128" rx="0" fill="rgba(0,0,0,0.018)"/>
      {/* title */}
      <rect x="55" y="10" width="110" height="7" rx="3" fill={active ? '#c4a030' : '#c8c4bc'} opacity="0.55"/>
      {/* author */}
      <rect x="80" y="20" width="60" height="4" rx="2" fill={lineC} opacity="0.5"/>
      {/* poem lines */}
      {[30,37,44,51].map((y, i) => (
        <rect key={i} x="35" y={y} width={[120,95,110,75][i]} height="4" rx="2" fill={lineC} opacity="0.7"/>
      ))}
      {/* divider */}
      <line x1="35" y1="62" x2="185" y2="62" stroke={border} strokeWidth="0.75" strokeDasharray="3 2"/>
      {/* block quote bar */}
      <rect x="35" y="70" width="3" height="20" rx="1.5" fill={accent}/>
      {/* quoted lines */}
      <rect x="42" y="72" width="90" height="4" rx="2" fill={accent} opacity="0.35"/>
      <rect x="42" y="80" width="70" height="4" rx="2" fill={accent} opacity="0.35"/>
      {/* analysis text */}
      <rect x="35" y="96" width="150" height="3.5" rx="2" fill={lineC} opacity="0.5"/>
      <rect x="35" y="103" width="135" height="3.5" rx="2" fill={lineC} opacity="0.5"/>
      <rect x="35" y="110" width="100" height="3.5" rx="2" fill={lineC} opacity="0.5"/>
    </svg>
  )
}

function CinematicPreview({ active }) {
  const border = active ? '#c4a030' : '#d4d0c8'
  const bg = active ? '#1c1812' : '#2e2b24'
  const cardBg = active ? 'rgba(255,248,225,0.12)' : 'rgba(255,255,255,0.07)'
  const textLine = active ? 'rgba(255,248,210,0.7)' : 'rgba(255,255,255,0.3)'
  const commentBg = active ? 'rgba(255,248,210,0.9)' : 'rgba(255,255,255,0.55)'
  const accent = active ? '#c4a030' : '#888'
  return (
    <svg viewBox="0 0 220 130" xmlns="http://www.w3.org/2000/svg" className="layout-preview-svg">
      <rect x="1" y="1" width="218" height="128" rx="6" fill={bg} stroke={border} strokeWidth="1.5"/>
      {/* Stanza card moving right */}
      <rect x="30" y="22" width="100" height="42" rx="5" fill={cardBg} stroke="rgba(255,248,210,0.15)" strokeWidth="0.8"/>
      {[30,38,46,54].map((y, i) => (
        <rect key={i} x="38" y={y} width={[72,58,65,44][i]} height="3.5" rx="2" fill={textLine}/>
      ))}
      {/* Arrow showing movement */}
      <line x1="138" y1="43" x2="152" y2="43" stroke={accent} strokeWidth="1" opacity="0.6"/>
      <polyline points="149,40 152,43 149,46" fill="none" stroke={accent} strokeWidth="1" opacity="0.6"/>
      {/* Comment card catching up */}
      <rect x="55" y="74" width="110" height="40" rx="5" fill={commentBg} stroke={active ? '#c4a030' : '#aaa'} strokeWidth="1"/>
      <rect x="55" y="74" width="4" height="40" rx="2" fill={accent} opacity="0.8"/>
      <rect x="64" y="80" width="55" height="3.5" rx="2" fill={active ? '#8a6a10' : '#888'} opacity="0.7"/>
      {[88,95,102].map((y, i) => (
        <rect key={i} x="64" y={y} width={[88,75,60][i]} height="3" rx="2" fill={active ? '#4a3a10' : '#666'} opacity="0.5"/>
      ))}
      {/* Catch-up arrow from left */}
      <line x1="18" y1="94" x2="48" y2="94" stroke={accent} strokeWidth="1" strokeDasharray="3 2" opacity="0.7"/>
      <polyline points="45,91 48,94 45,97" fill="none" stroke={accent} strokeWidth="1" opacity="0.7"/>
      {/* Progress dots */}
      <circle cx="96" cy="120" r="3" fill={active ? '#e0d8c0' : '#555'}/>
      <circle cx="107" cy="120" r="3.5" fill={accent}/>
      <circle cx="118" cy="120" r="3" fill={active ? '#e0d8c0' : '#555'}/>
    </svg>
  )
}

// ── Poem Entry Modal ─────────────────────────────────────────────

function PoemEntryModal({ onClose, onSave, initialPoem = null }) {
  const isEditing = initialPoem !== null
  const [step, setStep] = useState(1)
  const [title, setTitle] = useState(initialPoem?.title ?? '')
  const [author, setAuthor] = useState(initialPoem?.author ?? '')
  const [poemText, setPoemText] = useState(initialPoem ? initialPoem.lines.join('\n') : '')
  const [layout, setLayout] = useState(initialPoem?.layout ?? 'side-by-side')
  const [comments, setComments] = useState(initialPoem?.comments ?? [])
  const [commentText, setCommentText] = useState('')
  const [selectedLines, setSelectedLines] = useState(new Set())
  const [dragPreview, setDragPreview] = useState(new Set())
  const [advancedMode, setAdvancedMode] = useState(false)
  const [selectedWords, setSelectedWords] = useState(new Set()) // "lineNum:wordIdx"

  const isDraggingRef = useRef(false)
  const didDragRef = useRef(false)
  const dragStartRef = useRef(null)
  const dragPreviewRef = useRef(new Set())
  const commitRef = useRef(null)

  const commentDragIndexRef = useRef(null)
  const [commentDragOver, setCommentDragOver] = useState(null)

  const poemLines = poemText ? poemText.split('\n') : []

  const rangeSet = (a, b) => {
    const s = new Set()
    for (let i = Math.min(a, b); i <= Math.max(a, b); i++) s.add(i)
    return s
  }

  commitRef.current = () => {
    if (!isDraggingRef.current) return
    if (didDragRef.current) {
      setSelectedLines(new Set(dragPreviewRef.current))
    }
    isDraggingRef.current = false
    setDragPreview(new Set())
  }

  useEffect(() => {
    const handler = () => commitRef.current()
    window.addEventListener('mouseup', handler)
    return () => window.removeEventListener('mouseup', handler)
  }, [])

  const onLineMouseDown = (e, lineNum) => {
    e.preventDefault()
    isDraggingRef.current = true
    didDragRef.current = false
    dragStartRef.current = lineNum
    dragPreviewRef.current = new Set([lineNum])
    setDragPreview(new Set([lineNum]))
  }

  const onLineMouseEnter = (lineNum) => {
    if (!isDraggingRef.current) return
    didDragRef.current = true
    const s = rangeSet(dragStartRef.current, lineNum)
    dragPreviewRef.current = s
    setDragPreview(new Set(s))
  }

  const onLineMouseUp = (e, lineNum) => {
    if (!isDraggingRef.current) return
    isDraggingRef.current = false
    setDragPreview(new Set())
    if (!didDragRef.current) {
      setSelectedLines(prev => {
        const next = new Set(prev)
        if (next.has(lineNum)) next.delete(lineNum)
        else next.add(lineNum)
        return next
      })
    } else {
      setSelectedLines(rangeSet(dragStartRef.current, lineNum))
    }
  }

  const toggleWord = (lineNum, wordIdx) => {
    const key = `${lineNum}:${wordIdx}`
    setSelectedWords(prev => {
      const next = new Set(prev)
      if (next.has(key)) next.delete(key); else next.add(key)
      return next
    })
  }

  const wordSelectionLineNumbers = (words) => {
    const lines = new Set()
    words.forEach(k => lines.add(parseInt(k.split(':')[0])))
    return Array.from(lines).sort((a, b) => a - b)
  }

  const toggleAdvancedMode = () => {
    setAdvancedMode(v => !v)
    setSelectedLines(new Set())
    setSelectedWords(new Set())
  }

  const addComment = () => {
    if (!commentText.trim()) return
    if (advancedMode) {
      if (selectedWords.size === 0) return
      const lineNumbers = wordSelectionLineNumbers(selectedWords)
      const wordSelections = Array.from(selectedWords).map(k => {
        const [line, word] = k.split(':').map(Number)
        return { line, word }
      })
      setComments(prev => [...prev, { text: commentText.trim(), lineNumbers, wordSelections }])
      setCommentText('')
      setSelectedWords(new Set())
    } else {
      if (selectedLines.size === 0) return
      setComments(prev => [...prev, {
        text: commentText.trim(),
        lineNumbers: Array.from(selectedLines).sort((a, b) => a - b),
      }])
      setCommentText('')
      setSelectedLines(new Set())
    }
  }

  const removeComment = (i) => setComments(prev => prev.filter((_, idx) => idx !== i))

  const onCommentDragStart = (e, i) => {
    commentDragIndexRef.current = i
    e.dataTransfer.effectAllowed = 'move'
  }

  const onCommentDragOver = (e, i) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'move'
    if (i !== commentDragIndexRef.current) setCommentDragOver(i)
  }

  const onCommentDrop = (e, i) => {
    e.preventDefault()
    const from = commentDragIndexRef.current
    if (from === null || from === i) return
    setComments(prev => {
      const next = [...prev]
      const [moved] = next.splice(from, 1)
      next.splice(i, 0, moved)
      return next
    })
    commentDragIndexRef.current = null
    setCommentDragOver(null)
  }

  const onCommentDragEnd = () => {
    commentDragIndexRef.current = null
    setCommentDragOver(null)
  }

  const handleSave = () => {
    if (!title.trim() || poemLines.length === 0) return
    onSave({ title: title.trim(), author: author.trim(), lines: poemLines, comments, layout })
    onClose()
  }

  const badgeText = (nums) => {
    if (!nums || nums.length === 0) return ''
    const sorted = [...nums].sort((a, b) => a - b)
    if (sorted.length === 1) return `Line ${sorted[0]}`
    return `Lines ${sorted[0]}–${sorted[sorted.length - 1]}`
  }

  const displaySelected = dragPreview.size > 0 ? dragPreview : selectedLines
  const canProceedStep1 = title.trim() && poemText.trim()

  const stepTitles = ['Edit Poem', 'Edit Comments', 'Presentation Style']
  const stepTitle = isEditing
    ? stepTitles[step - 1]
    : ['Enter Poem', 'Add Comments', 'Presentation Style'][step - 1]

  return (
    <div className="modal-overlay" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose() }}>
      <div className="modal">

        {/* Header with step indicators */}
        <div className="modal-header">
          <div className="modal-header-left">
            <h2>{stepTitle}</h2>
            <div className="step-dots">
              {[1,2,3].map(n => (
                <button key={n} className={`step-dot${step === n ? ' step-dot-active' : ''}${n === 1 || (n === 2) || (n === 3 && canProceedStep1) ? '' : ' step-dot-disabled'}`}
                  onClick={() => { if (n === 1 || n === 2 || (n === 3 && canProceedStep1)) setStep(n) }}
                  title={['Poem text', 'Comments', 'Presentation'][n-1]}
                />
              ))}
            </div>
          </div>
          <button className="modal-close" onClick={onClose} aria-label="Close">&times;</button>
        </div>

        {/* Step 1: Poem text */}
        {step === 1 && (
          <>
            <div className="modal-body">
              <div className="form-group">
                <label>Title</label>
                <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Poem title" autoFocus />
              </div>
              <div className="form-group">
                <label>Author</label>
                <input value={author} onChange={e => setAuthor(e.target.value)} placeholder="Author name" />
              </div>
              <div className="form-group">
                <label>Poem Text</label>
                <textarea
                  value={poemText}
                  onChange={e => setPoemText(e.target.value)}
                  placeholder={"Enter the poem here — one line per line.\nLeave a blank line between stanzas."}
                  rows={14}
                />
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn-secondary" onClick={onClose}>Cancel</button>
              <button className="btn-primary" disabled={!canProceedStep1} onClick={() => setStep(2)}>
                Comments &rarr;
              </button>
            </div>
          </>
        )}

        {/* Step 2: Comments */}
        {step === 2 && (
          <>
            <div className="modal-body-step2">
              <div className="step2-layout">
                {!advancedMode ? (
                  <div className="line-picker">
                    <p className="picker-hint">Click a line to toggle &middot; Drag to select a range</p>
                    <div className="picker-lines">
                      {poemLines.map((line, i) => {
                        const lineNum = i + 1
                        const isSelected = displaySelected.has(lineNum)
                        const isEmpty = line.trim() === ''
                        return (
                          <div
                            key={i}
                            className={`picker-line${isSelected ? ' picker-selected' : ''}${isEmpty ? ' picker-empty' : ''}`}
                            onMouseDown={(e) => onLineMouseDown(e, lineNum)}
                            onMouseEnter={() => onLineMouseEnter(lineNum)}
                            onMouseUp={(e) => onLineMouseUp(e, lineNum)}
                          >
                            <span className="picker-linenum">{lineNum}</span>
                            <span className="picker-linetext">{line || ' '}</span>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                ) : (
                  <div className="line-picker word-picker">
                    <p className="picker-hint">Click individual words to select them</p>
                    <div className="picker-lines">
                      {poemLines.map((line, i) => {
                        const lineNum = i + 1
                        const isEmpty = line.trim() === ''
                        const tokens = isEmpty ? [] : line.split(' ')
                        return (
                          <div key={i} className={`picker-line${isEmpty ? ' picker-empty' : ''}`}>
                            <span className="picker-linenum">{lineNum}</span>
                            <span className="picker-linewords">
                              {isEmpty ? ' ' : tokens.map((word, wi) => {
                                const isSelected = selectedWords.has(`${lineNum}:${wi}`)
                                return (
                                  <span key={wi}>
                                    <span
                                      className={`picker-word${isSelected ? ' picker-word-selected' : ''}`}
                                      onClick={() => toggleWord(lineNum, wi)}
                                    >{word}</span>
                                    {wi < tokens.length - 1 ? ' ' : ''}
                                  </span>
                                )
                              })}
                            </span>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                )}

                <div className="comment-editor">
                  <div className="form-group">
                    <label>Comment</label>
                    <textarea
                      value={commentText}
                      onChange={e => setCommentText(e.target.value)}
                      placeholder={
                        advancedMode
                          ? (selectedWords.size === 0 ? 'Click individual words in the poem, then write your analysis here…' : 'Write your analysis for the selected words…')
                          : (selectedLines.size === 0 ? 'Select lines from the poem, then write your analysis here…' : 'Write your analysis for the selected lines…')
                      }
                      rows={5}
                    />
                    <div className="comment-btn-row">
                      <button
                        className="btn-primary btn-add-comment"
                        disabled={advancedMode ? (!commentText.trim() || selectedWords.size === 0) : (!commentText.trim() || selectedLines.size === 0)}
                        onClick={addComment}
                      >
                        Add Comment
                      </button>
                      <button
                        className={`btn-advanced${advancedMode ? ' btn-advanced-active' : ''}`}
                        type="button"
                        onClick={toggleAdvancedMode}
                        title={advancedMode ? 'Switch to line selection' : 'Switch to word-level selection'}
                      >
                        Advanced
                      </button>
                    </div>
                  </div>
                  <div className="added-comments">
                    {comments.length === 0 ? (
                      <p className="no-comments">No comments yet. Select lines above and add your analysis.</p>
                    ) : (
                      comments.map((c, i) => (
                        <div
                          key={i}
                          className={`added-comment${commentDragOver === i ? ' added-comment-drag-over' : ''}`}
                          draggable
                          onDragStart={(e) => onCommentDragStart(e, i)}
                          onDragOver={(e) => onCommentDragOver(e, i)}
                          onDrop={(e) => onCommentDrop(e, i)}
                          onDragEnd={onCommentDragEnd}
                        >
                          <span className="drag-handle" title="Drag to reorder">&#8942;&#8942;</span>
                          <p className="added-comment-text">{c.text}</p>
                          <button className="btn-remove" onClick={() => removeComment(i)}>Remove</button>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn-secondary" onClick={() => setStep(1)}>&larr; Back</button>
              <button className="btn-primary" onClick={() => setStep(3)}>
                Presentation &rarr;
              </button>
            </div>
          </>
        )}

        {/* Step 3: Presentation Style */}
        {step === 3 && (
          <>
            <div className="modal-body step3-body">
              <p className="step3-hint">Choose how this poem is displayed to readers.</p>
              <div className="layout-choices">

                <button
                  type="button"
                  className={`layout-choice${layout === 'side-by-side' ? ' layout-choice-active' : ''}`}
                  onClick={() => setLayout('side-by-side')}
                >
                  <SideBySidePreview active={layout === 'side-by-side'} />
                  <div className="layout-choice-label">Side by Side</div>
                  <div className="layout-choice-desc">Poem on the left, comments scroll on the right. The active comment highlights the lines it references.</div>
                </button>

                <button
                  type="button"
                  className={`layout-choice${layout === 'annotated' ? ' layout-choice-active' : ''}`}
                  onClick={() => setLayout('annotated')}
                >
                  <AnnotatedPreview active={layout === 'annotated'} />
                  <div className="layout-choice-label">Annotated Scroll</div>
                  <div className="layout-choice-desc">Single centered column. The full poem appears first, then each comment is shown as a block quote with analysis beneath.</div>
                </button>

                <button
                  type="button"
                  className={`layout-choice${layout === 'scroll-reveal' ? ' layout-choice-active' : ''}`}
                  onClick={() => setLayout('scroll-reveal')}
                >
                  <ScrollRevealPreview active={layout === 'scroll-reveal'} />
                  <div className="layout-choice-label">Scroll Reveal</div>
                  <div className="layout-choice-desc">Poem centered on screen. Scroll to reveal comments one at a time — alternating left and right — with highlighted lines in the poem.</div>
                </button>

                <button
                  type="button"
                  className={`layout-choice${layout === 'cinematic' ? ' layout-choice-active' : ''}`}
                  onClick={() => setLayout('cinematic')}
                >
                  <CinematicPreview active={layout === 'cinematic'} />
                  <div className="layout-choice-label">Cinematic Scroll</div>
                  <div className="layout-choice-desc">Dark stage, horizontal scroll. Title, then each stanza, then each comment's lines drift left-to-right — the comment card rushes in to join them.</div>
                </button>

              </div>
            </div>
            <div className="modal-footer">
              <button className="btn-secondary" onClick={() => setStep(2)}>&larr; Back</button>
              <button className="btn-primary" onClick={handleSave}>
                {isEditing ? 'Update Poem' : 'Save Poem'}
              </button>
            </div>
          </>
        )}

      </div>
    </div>
  )
}

// ── Annotated Scroll Layout ──────────────────────────────────────────

function AnnotatedLayout({ poem, fading, studentName }) {
  return (
    <div className={`annotated-view poem-fade${fading ? ' fading' : ''}`}>
      <div className="annotated-inner">
        <div className="annotated-poem-section">
          <h1 className="poem-title">{poem.title}</h1>
          <p className="poem-author">{poem.author}</p>
          <div className="annotated-poem-body">
            {poem.lines.map((line, i) => (
              <div key={i} className="poem-line">{line || ' '}</div>
            ))}
          </div>
        </div>

        <div className="annotated-divider" />

        <div className="annotated-analysis-section">
          <p className="annotated-byline">Analysis by {studentName}</p>
          {poem.comments.map((comment, i) => {
            let minLine, maxLine
            if (comment.wordSelections?.length) {
              const lines = comment.wordSelections.map(w => w.line)
              minLine = Math.min(...lines)
              maxLine = Math.max(...lines)
            } else if (comment.lineNumbers?.length) {
              minLine = Math.min(...comment.lineNumbers)
              maxLine = Math.max(...comment.lineNumbers)
            }

            const hlLines = comment.wordSelections ? new Set() : new Set(comment.lineNumbers ?? [])
            const hlWords = comment.wordSelections
              ? new Set(comment.wordSelections.map(w => `${w.line}:${w.word}`))
              : new Set()

            const rangeLines = minLine != null ? poem.lines.slice(minLine - 1, maxLine) : []

            return (
              <div key={i} className="annotated-block">
                {rangeLines.length > 0 && (
                  <blockquote className="annotated-quote">
                    {rangeLines.map((line, j) => {
                      const lineNum = minLine + j
                      const isLineFull = hlLines.has(lineNum)
                      const tokens = line ? line.split(' ') : []
                      const lineHasWordHL = tokens.some((_, wi) => hlWords.has(`${lineNum}:${wi}`))
                      return (
                        <div key={j} className={`poem-line${isLineFull ? ' highlighted' : ''}`}>
                          {lineHasWordHL
                            ? tokens.map((word, wi) => (
                                <span key={wi}>
                                  <span className={hlWords.has(`${lineNum}:${wi}`) ? 'word-highlighted' : undefined}>{word}</span>
                                  {wi < tokens.length - 1 ? ' ' : ''}
                                </span>
                              ))
                            : (line || ' ')
                          }
                        </div>
                      )
                    })}
                  </blockquote>
                )}
                <p className="annotated-comment-text">{comment.text}</p>
              </div>
            )
          })}
          <div className="annotated-the-end">The End</div>
        </div>
      </div>
    </div>
  )
}

// ── Scroll Reveal Layout ─────────────────────────────────────────

function ScrollRevealLayout({ poem, fading }) {
  const [scrollPos, setScrollPos] = useState(0)
  const scrollPosRef = useRef(0)
  const containerRef = useRef(null)
  const poemColRef = useRef(null)
  const lineRefs = useRef([])
  const scrollCancelRef = useRef(() => {})

  const numComments = poem.comments.length
  const maxScroll = numComments + 0.5

  useEffect(() => {
    scrollPosRef.current = 0
    setScrollPos(0)
  }, [poem])

  useEffect(() => {
    const container = containerRef.current
    if (!container) return
    const handleWheel = (e) => {
      // Let normal scroll happen when cursor is over the poem column
      if (poemColRef.current && poemColRef.current.contains(e.target)) return
      e.preventDefault()
      // Slowed by factor of 5 vs original (/ 400 → / 2000)
      const delta = e.deltaY / 2000
      scrollPosRef.current = Math.max(0, Math.min(maxScroll, scrollPosRef.current + delta))
      setScrollPos(scrollPosRef.current)
    }
    container.addEventListener('wheel', handleWheel, { passive: false })
    return () => container.removeEventListener('wheel', handleWheel)
  }, [maxScroll])

  // comment i occupies scrollPos range [i, i+1]
  // gap 0–0.2, fade-in 0.2–0.4, full 0.4–0.6, fade-out 0.6–0.8, gap 0.8–1
  const getOpacity = (i) => {
    const local = scrollPos - i
    if (local < 0 || local > 1) return 0
    if (local < 0.2) return 0
    if (local < 0.4) return (local - 0.2) / 0.2
    if (local < 0.6) return 1
    if (local < 0.8) return 1 - (local - 0.6) / 0.2
    return 0
  }

  let activeIdx = -1
  for (let i = 0; i < numComments; i++) {
    if (getOpacity(i) >= 0.5) { activeIdx = i; break }
  }

  const endOpacity = Math.min(1, Math.max(0, (scrollPos - (numComments - 0.1)) / 0.4))

  const activeComment = activeIdx >= 0 ? poem.comments[activeIdx] : null
  const highlightedLines = activeComment && !activeComment.wordSelections
    ? new Set(activeComment.lineNumbers)
    : new Set()
  const highlightedWords = activeComment?.wordSelections
    ? new Set(activeComment.wordSelections.map(w => `${w.line}:${w.word}`))
    : new Set()

  // Auto-scroll poem so referenced lines are vertically centered when a comment becomes active
  useEffect(() => {
    if (activeIdx < 0 || !poemColRef.current) return
    const comment = poem.comments[activeIdx]
    if (!comment?.lineNumbers?.length) return
    const lineNums = comment.lineNumbers
    const firstEl = lineRefs.current[Math.min(...lineNums) - 1]
    const lastEl = lineRefs.current[Math.max(...lineNums) - 1]
    if (!firstEl) return
    const poemEl = poemColRef.current
    const poemRect = poemEl.getBoundingClientRect()
    const firstTop = firstEl.getBoundingClientRect().top - poemRect.top + poemEl.scrollTop
    const lastBottom = (lastEl ?? firstEl).getBoundingClientRect().bottom - poemRect.top + poemEl.scrollTop
    const targetTop = (firstTop + lastBottom) / 2 - poemRect.height / 2
    scrollCancelRef.current()
    scrollCancelRef.current = smoothScrollTo(poemEl, targetTop)
  }, [activeIdx, poem])

  const renderComment = (comment, i) => {
    const opacity = getOpacity(i)
    return (
      <div
        key={i}
        className="scroll-reveal-comment"
        style={{ opacity, pointerEvents: opacity > 0 ? 'auto' : 'none' }}
      >
        <p className="comment-text">{comment.text}</p>
      </div>
    )
  }

  return (
    <div className={`scroll-reveal-view poem-fade${fading ? ' fading' : ''}`} ref={containerRef}>

      {/* Left side: even-indexed comments */}
      <div className="scroll-reveal-side scroll-reveal-left-side">
        {poem.comments.map((comment, i) => i % 2 === 0 ? renderComment(comment, i) : null)}
        {scrollPos < 0.2 && numComments > 0 && (
          <div className="scroll-reveal-hint">Scroll to reveal comments</div>
        )}
        <div className="scroll-reveal-the-end" style={{ opacity: endOpacity }}>The End</div>
      </div>

      {/* Center: poem — normal scroll works here */}
      <div className="scroll-reveal-poem" ref={poemColRef}>
        <h1 className="poem-title">{poem.title}</h1>
        <p className="poem-author">{poem.author}</p>
        <div className="poem-body">
          {poem.lines.map((line, i) => {
            const lineNum = i + 1
            const isLineFull = highlightedLines.has(lineNum)
            const tokens = line ? line.split(' ') : []
            const lineHasWordHL = tokens.some((_, wi) => highlightedWords.has(`${lineNum}:${wi}`))
            return (
              <div key={i} ref={el => { lineRefs.current[i] = el }} className={`poem-line${isLineFull ? ' highlighted' : ''}`}>
                {lineHasWordHL
                  ? tokens.map((word, wi) => (
                      <span key={wi}>
                        <span className={highlightedWords.has(`${lineNum}:${wi}`) ? 'word-highlighted' : undefined}>{word}</span>
                        {wi < tokens.length - 1 ? ' ' : ''}
                      </span>
                    ))
                  : (line || ' ')
                }
              </div>
            )
          })}
        </div>
      </div>

      {/* Right side: odd-indexed comments */}
      <div className="scroll-reveal-side scroll-reveal-right-side">
        {poem.comments.map((comment, i) => i % 2 === 1 ? renderComment(comment, i) : null)}
        {scrollPos < 0.2 && numComments > 0 && (
          <div className="scroll-reveal-hint">Scroll to reveal comments</div>
        )}
        <div className="scroll-reveal-the-end" style={{ opacity: endOpacity }}>The End</div>
      </div>

      {/* Progress dots */}
      {numComments > 0 && (
        <div className="scroll-reveal-progress">
          {poem.comments.map((_, i) => (
            <div key={i} className={`scroll-reveal-dot${activeIdx === i ? ' active' : ''}`} />
          ))}
        </div>
      )}
    </div>
  )
}

// ── Cinematic Scroll Layout ──────────────────────────────────────

function buildStanzas(lines) {
  const stanzas = []
  let current = []
  for (const line of lines) {
    if (line === '') {
      if (current.length > 0) { stanzas.push(current); current = [] }
    } else {
      current.push(line)
      if (current.length === 10) { stanzas.push(current); current = [] }
    }
  }
  if (current.length > 0) stanzas.push(current)
  return stanzas
}

function CinematicLayout({ poem, fading, studentName }) {
  // animState is the single render-driving value updated by the RAF loop
  const [animState, setAnimState] = useState({ scrollPos: 0, bobY: 0 })
  const targetRef    = useRef(0)   // desired scroll pos (set by wheel)
  const currentRef   = useRef(0)   // spring-smoothed scroll pos
  const startTimeRef = useRef(null)
  const maxScrollRef = useRef(0)
  const containerRef = useRef(null)

  const stanzas = useMemo(() => buildStanzas(poem.lines), [poem.lines])

  const scenes = useMemo(() => {
    const s = [{ type: 'title' }]
    stanzas.forEach(lines => s.push({ type: 'stanza', lines }))
    if (poem.comments.length > 0) s.push({ type: 'byline' })
    poem.comments.forEach(comment => s.push({ type: 'comment', comment }))
    s.push({ type: 'end' })
    return s
  }, [stanzas, poem.comments])

  maxScrollRef.current = scenes.length - 0.5

  // Reset when poem switches
  useEffect(() => {
    targetRef.current  = 0
    currentRef.current = 0
    startTimeRef.current = null
    setAnimState({ scrollPos: 0, bobY: 0 })
  }, [poem])

  // Persistent RAF loop: spring + bob
  useEffect(() => {
    let rafId
    const loop = (now) => {
      if (!startTimeRef.current) startTimeRef.current = now
      const t = (now - startTimeRef.current) / 1000  // seconds

      const diff = targetRef.current - currentRef.current
      currentRef.current += diff * 0.085  // exponential spring

      // Bob fades out while actively scrolling so it doesn't fight the motion
      const settle = Math.max(0, 1 - Math.abs(diff) * 8)
      const bobY = Math.sin(t * 1.1) * 9 * settle  // ~9 px peak, 0.17 Hz

      setAnimState({ scrollPos: currentRef.current, bobY })
      rafId = requestAnimationFrame(loop)
    }
    rafId = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(rafId)
  }, [])

  // Wheel only moves the target; RAF does the smoothing
  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const onWheel = (e) => {
      e.preventDefault()
      targetRef.current = Math.max(
        0, Math.min(maxScrollRef.current, targetRef.current + e.deltaY / 1800)
      )
    }
    el.addEventListener('wheel', onWheel, { passive: false })
    return () => el.removeEventListener('wheel', onWheel)
  }, [])

  const { scrollPos, bobY } = animState

  const CATCH_START = 0.38
  const CATCH_END   = 0.54

  const getCommentX = (local) => {
    if (local < CATCH_START) return -130
    if (local < CATCH_END) {
      const t = (local - CATCH_START) / (CATCH_END - CATCH_START)
      const eased = 1 - Math.pow(1 - t, 3)
      const endX = (CATCH_END - 0.5) * 200
      return -130 + eased * (endX + 130)
    }
    return (local - 0.5) * 200
  }

  // Bob amplitude tapers as card moves away from screen centre
  const centredBob = (local) => bobY * Math.max(0, 1 - Math.abs(local - 0.5) * 5)

  const activeScene = Math.round(scrollPos)

  return (
    <div
      className={`cinematic-view poem-fade${fading ? ' fading' : ''}`}
      ref={containerRef}
    >
      {scenes.map((scene, i) => {
        const local = scrollPos - i
        if (local < -0.08 || local > 1.08) return null
        const tx  = (local - 0.5) * 200
        const bob = centredBob(local)

        if (scene.type === 'title') {
          return (
            <div
              key={i}
              className="cinematic-card cinematic-title-card"
              style={{ transform: `translate(calc(-50% + ${tx}vw), calc(-50% + ${bob}px))` }}
            >
              <h1 className="cinematic-poem-title">{poem.title}</h1>
              <p className="cinematic-poem-author">{poem.author}</p>
            </div>
          )
        }

        if (scene.type === 'byline') {
          return (
            <div
              key={i}
              className="cinematic-card cinematic-byline-card"
              style={{ transform: `translate(calc(-50% + ${tx}vw), calc(-50% + ${bob}px))` }}
            >
              <p className="cinematic-byline-text">Analysis by</p>
              <p className="cinematic-byline-name">{studentName}</p>
            </div>
          )
        }

        if (scene.type === 'stanza') {
          return (
            <div
              key={i}
              className="cinematic-card cinematic-stanza-card"
              style={{ transform: `translate(calc(-50% + ${tx}vw), calc(-50% + ${bob}px))` }}
            >
              {scene.lines.map((line, j) => (
                <div key={j} className="cinematic-poem-line">{line}</div>
              ))}
            </div>
          )
        }

        if (scene.type === 'comment') {
          const { comment } = scene
          let minLine, maxLine
          if (comment.wordSelections?.length) {
            const ls = comment.wordSelections.map(w => w.line)
            minLine = Math.min(...ls); maxLine = Math.max(...ls)
          } else if (comment.lineNumbers?.length) {
            minLine = Math.min(...comment.lineNumbers)
            maxLine = Math.max(...comment.lineNumbers)
          }
          const rangeLines = minLine != null ? poem.lines.slice(minLine - 1, maxLine) : []
          const commentX   = getCommentX(local)
          const commentBob = local >= CATCH_END ? bob : 0

          return (
            <React.Fragment key={i}>
              <div
                className="cinematic-card cinematic-lines-card"
                style={{ transform: `translate(calc(-50% + ${tx}vw), calc(-50% - 6rem + ${bob}px))` }}
              >
                {rangeLines.map((line, j) => (
                  <div key={j} className="cinematic-poem-line cinematic-poem-line-hl">{line || ' '}</div>
                ))}
              </div>
              <div
                className="cinematic-card cinematic-comment-card"
                style={{ transform: `translate(calc(-50% + ${commentX}vw), calc(-50% + 6rem + ${commentBob}px))` }}
              >
                <p className="cinematic-comment-text">{comment.text}</p>
              </div>
            </React.Fragment>
          )
        }

        if (scene.type === 'end') {
          return (
            <div
              key={i}
              className="cinematic-card cinematic-end-card"
              style={{ transform: `translate(calc(-50% + ${tx}vw), calc(-50% + ${bob}px))` }}
            >
              <p className="cinematic-end-text">The End</p>
            </div>
          )
        }

        return null
      })}

      <div className="cinematic-progress">
        {scenes.map((_, i) => (
          <div key={i} className={`cinematic-dot${i === activeScene ? ' active' : ''}`} />
        ))}
      </div>

      {scrollPos < 0.15 && (
        <div className="cinematic-hint">scroll to advance →</div>
      )}
    </div>
  )
}

// ── Export JSON Modal ────────────────────────────────────────────

function ExportModal({ poems, onClose }) {
  const json = JSON.stringify(poems, null, 2)
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(json).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  return (
    <div className="modal-overlay" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose() }}>
      <div className="modal modal-wide">
        <div className="modal-header">
          <h2>Export JSON</h2>
          <div className="modal-header-actions">
            <button className="btn-icon" onClick={handleCopy} title="Copy to clipboard">
              {copied ? '✓ Copied' : '⎘ Copy'}
            </button>
            <button className="modal-close" onClick={onClose} aria-label="Close">&times;</button>
          </div>
        </div>
        <div className="modal-body">
          <pre className="json-display">{json}</pre>
        </div>
      </div>
    </div>
  )
}

// ── Load JSON Modal ───────────────────────────────────────────────

function LoadModal({ onClose, onLoad }) {
  const [text, setText] = useState('')
  const [error, setError] = useState('')

  const handleLoad = () => {
    try {
      const parsed = JSON.parse(text.trim())
      if (!Array.isArray(parsed)) { setError('JSON must be an array of poems.'); return }
      for (const p of parsed) {
        if (typeof p.title !== 'string' || !Array.isArray(p.lines) || !Array.isArray(p.comments)) {
          setError('Each poem must have title (string), lines (array), and comments (array).')
          return
        }
      }
      onLoad(parsed)
      onClose()
    } catch {
      setError('Invalid JSON — check for syntax errors and try again.')
    }
  }

  return (
    <div className="modal-overlay" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose() }}>
      <div className="modal modal-wide">
        <div className="modal-header">
          <h2>Load JSON</h2>
          <button className="modal-close" onClick={onClose} aria-label="Close">&times;</button>
        </div>
        <div className="modal-body">
          <p className="load-hint">Paste a JSON array of poems below. This will <strong>replace</strong> all current poems.</p>
          <textarea
            className="json-input"
            value={text}
            onChange={e => { setText(e.target.value); setError('') }}
            placeholder={'[\n  {\n    "title": "...",\n    "author": "...",\n    "lines": ["..."],\n    "comments": [{ "text": "...", "lineNumbers": [1] }]\n  }\n]'}
            rows={16}
            spellCheck={false}
          />
          {error && <p className="load-error">{error}</p>}
        </div>
        <div className="modal-footer">
          <button className="btn-secondary" onClick={onClose}>Cancel</button>
          <button className="btn-primary" disabled={!text.trim()} onClick={handleLoad}>
            Load Poems
          </button>
        </div>
      </div>
    </div>
  )
}

// ── Main App ─────────────────────────────────────────────────────

export default function App() {
  const [poems, setPoems] = useState(() => {
    try {
      const saved = localStorage.getItem('poem-analysis-poems')
      return saved ? JSON.parse(saved) : initialPoems
    } catch {
      return initialPoems
    }
  })

  useEffect(() => {
    localStorage.setItem('poem-analysis-poems', JSON.stringify(poems))
  }, [poems])

  const [selectedPoemIndex, setSelectedPoemIndex] = useState(0)
  const [displayedPoemIndex, setDisplayedPoemIndex] = useState(0)
  const [fading, setFading] = useState(false)
  const [activeCommentIndex, setActiveCommentIndex] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [editingIndex, setEditingIndex] = useState(null)
  const [mode, setMode] = useState('display')
  const [showExport, setShowExport] = useState(false)
  const [showLoad, setShowLoad] = useState(false)
  const rightColRef = useRef(null)
  const leftColRef = useRef(null)
  const sideBySideLineRefs = useRef([])
  const leftColScrollCancelRef = useRef(() => {})
  const commentRefs = useRef([])
  const transitionTimer = useRef(null)

  const poem = poems[displayedPoemIndex]
  const poemLayout = poem.layout ?? 'side-by-side'
  const activeComment = poem.comments[activeCommentIndex] ?? null
  const highlightedLines = activeComment && !activeComment.wordSelections
    ? new Set(activeComment.lineNumbers)
    : new Set()
  // "lineNum:wordIdx" set for word-level highlight
  const highlightedWords = activeComment?.wordSelections
    ? new Set(activeComment.wordSelections.map(w => `${w.line}:${w.word}`))
    : new Set()

  const handlePoemChange = (newIndex) => {
    if (newIndex === displayedPoemIndex) return
    clearTimeout(transitionTimer.current)
    setSelectedPoemIndex(newIndex)
    setFading(true)
    transitionTimer.current = setTimeout(() => {
      setDisplayedPoemIndex(newIndex)
      requestAnimationFrame(() => requestAnimationFrame(() => setFading(false)))
    }, FADE_MS)
  }

  const updateActiveComment = useCallback(() => {
    const container = rightColRef.current
    if (!container) return

    const containerRect = container.getBoundingClientRect()
    const containerCenter = containerRect.top + containerRect.height / 2

    let closestIndex = 0
    let closestDistance = Infinity

    commentRefs.current.forEach((el, i) => {
      if (!el) return
      const rect = el.getBoundingClientRect()
      const elCenter = rect.top + rect.height / 2
      const distance = Math.abs(elCenter - containerCenter)
      if (distance < closestDistance) {
        closestDistance = distance
        closestIndex = i
      }
    })

    if (container.scrollTop < 1) {
      setActiveCommentIndex(null)
    } else {
      setActiveCommentIndex(closestIndex)
    }
  }, [])

  useEffect(() => {
    const container = rightColRef.current
    if (!container) return
    container.addEventListener('scroll', updateActiveComment, { passive: true })
    return () => container.removeEventListener('scroll', updateActiveComment)
  }, [updateActiveComment, poemLayout])

  useEffect(() => {
    setActiveCommentIndex(null)
    if (rightColRef.current) {
      rightColRef.current.scrollTop = 0
    }
  }, [displayedPoemIndex])

  // Auto-scroll left column so referenced lines are centered when active comment changes
  useEffect(() => {
    const comment = poem.comments[activeCommentIndex]
    if (!comment?.lineNumbers?.length || !leftColRef.current) return
    const lineNums = comment.lineNumbers
    const firstEl = sideBySideLineRefs.current[Math.min(...lineNums) - 1]
    const lastEl = sideBySideLineRefs.current[Math.max(...lineNums) - 1]
    if (!firstEl) return
    const colEl = leftColRef.current
    const colRect = colEl.getBoundingClientRect()
    const firstTop = firstEl.getBoundingClientRect().top - colRect.top + colEl.scrollTop
    const lastBottom = (lastEl ?? firstEl).getBoundingClientRect().bottom - colRect.top + colEl.scrollTop
    leftColScrollCancelRef.current()
    leftColScrollCancelRef.current = smoothScrollTo(colEl, (firstTop + lastBottom) / 2 - colRect.height / 2)
  }, [activeCommentIndex, poem])

  const handleSavePoem = (savedPoem) => {
    if (editingIndex !== null) {
      setPoems(prev => {
        const next = [...prev]
        next[editingIndex] = savedPoem
        return next
      })
      setEditingIndex(null)
    } else {
      setPoems(prev => {
        const next = [...prev, savedPoem]
        const newIndex = next.length - 1
        clearTimeout(transitionTimer.current)
        setSelectedPoemIndex(newIndex)
        setFading(true)
        transitionTimer.current = setTimeout(() => {
          setDisplayedPoemIndex(newIndex)
          requestAnimationFrame(() => requestAnimationFrame(() => setFading(false)))
        }, FADE_MS)
        return next
      })
    }
  }

  const handleLoadPoems = (newPoems) => {
    setPoems(newPoems)
    setSelectedPoemIndex(0)
    setDisplayedPoemIndex(0)
  }

  const handleEditPoem = () => {
    setEditingIndex(displayedPoemIndex)
    setShowForm(true)
  }

  const selectorBar = (
    <div className="selector-row">
      <select
        className="poem-selector"
        value={selectedPoemIndex}
        onChange={(e) => handlePoemChange(Number(e.target.value))}
      >
        {poems.map((p, i) => (
          <option key={i} value={i}>{p.title}</option>
        ))}
      </select>
      {mode === 'edit' && (
        <>
          <button className="add-poem-btn" onClick={() => { setEditingIndex(null); setShowForm(true) }}>
            + Add Poem
          </button>
          <button className="edit-poem-btn" onClick={handleEditPoem}>
            &#9998; Edit
          </button>
          <button className="json-btn" onClick={() => setShowExport(true)}>
            &#11014; Export JSON
          </button>
          <button className="json-btn" onClick={() => setShowLoad(true)}>
            &#11015; Load JSON
          </button>
        </>
      )}
      <button
        className={`mode-toggle-btn${mode === 'edit' ? ' mode-toggle-active' : ''}`}
        onClick={() => setMode(m => m === 'display' ? 'edit' : 'display')}
      >
        {mode === 'display' ? '✎ Edit Mode' : '✓ Done'}
      </button>
    </div>
  )

  return (
    <>
      {poemLayout === 'cinematic' ? (
        <div className="app app-cinematic">
          <div className="cinematic-topbar">{selectorBar}</div>
          <CinematicLayout poem={poem} fading={fading} studentName={studentName} />
        </div>
      ) : poemLayout === 'scroll-reveal' ? (
        <div className="app app-scroll-reveal">
          <div className="scroll-reveal-topbar">{selectorBar}</div>
          <ScrollRevealLayout poem={poem} fading={fading} studentName={studentName} />
        </div>
      ) : poemLayout === 'annotated' ? (
        <div className="app app-annotated">
          <div className="annotated-topbar">{selectorBar}</div>
          <AnnotatedLayout poem={poem} fading={fading} studentName={studentName} />
        </div>
      ) : (
        <div className="app">
          <div className="left-col" ref={leftColRef}>
            <div className="poem-header">
              {selectorBar}
              <div className={`poem-fade${fading ? ' fading' : ''}`}>
                <h1 className="poem-title">{poem.title}</h1>
                <p className="poem-author">{poem.author}</p>
              </div>
            </div>
            <div className={`poem-body poem-fade${fading ? ' fading' : ''}`}>
              {poem.lines.map((line, i) => {
                const lineNum = i + 1
                const isLineFull = highlightedLines.has(lineNum)
                const tokens = line ? line.split(' ') : []
                const lineHasWordHL = tokens.some((_, wi) => highlightedWords.has(`${lineNum}:${wi}`))
                return (
                  <div key={i} ref={el => { sideBySideLineRefs.current[i] = el }} className={`poem-line${isLineFull ? ' highlighted' : ''}`}>
                    {lineHasWordHL
                      ? tokens.map((word, wi) => (
                          <span key={wi}>
                            <span className={highlightedWords.has(`${lineNum}:${wi}`) ? 'word-highlighted' : undefined}>{word}</span>
                            {wi < tokens.length - 1 ? ' ' : ''}
                          </span>
                        ))
                      : (line || ' ')
                    }
                  </div>
                )
              })}
            </div>
          </div>

          <div className="right-wrapper">
            <div className="right-col" ref={rightColRef}>
              <div className="author-sticky">
                <div className="comment-card author-card">
                  <p className="comment-text">Analysis by: {studentName}</p>
                </div>
              </div>
              <div className={`poem-fade${fading ? ' fading' : ''}`}>
                <div className="comments-spacer" />
                {poem.comments.map((comment, i) => (
                  <div
                    key={i}
                    ref={(el) => { commentRefs.current[i] = el }}
                    className={`comment-card${activeCommentIndex === i ? ' active' : ''}`}
                  >
                    {/* NOTE: Do NOT add a "Lines X–Y" badge here or in any other presentation
                        mode comment card. Line indicators clutter the reading experience;
                        the poem highlighting already shows which lines a comment refers to. */}
                    <p className="comment-text">{comment.text}</p>
                  </div>
                ))}
                <div className="side-by-side-the-end">The End</div>
                <div className="comments-spacer" />
              </div>
            </div>
            <div className="bottom-fade" />
          </div>
        </div>
      )}

      {showForm && (
        <PoemEntryModal
          onClose={() => { setShowForm(false); setEditingIndex(null) }}
          onSave={handleSavePoem}
          initialPoem={editingIndex !== null ? poems[editingIndex] : null}
        />
      )}
      {showExport && (
        <ExportModal poems={poems} onClose={() => setShowExport(false)} />
      )}
      {showLoad && (
        <LoadModal onClose={() => setShowLoad(false)} onLoad={handleLoadPoems} />
      )}
    </>
  )
}

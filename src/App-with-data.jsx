import { useState, useEffect, useRef, useCallback } from 'react'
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

  const isDraggingRef = useRef(false)
  const didDragRef = useRef(false)
  const dragStartRef = useRef(null)
  const dragPreviewRef = useRef(new Set())
  const commitRef = useRef(null)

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

  const addComment = () => {
    if (!commentText.trim() || selectedLines.size === 0) return
    setComments(prev => [...prev, {
      text: commentText.trim(),
      lineNumbers: Array.from(selectedLines).sort((a, b) => a - b),
    }])
    setCommentText('')
    setSelectedLines(new Set())
  }

  const removeComment = (i) => setComments(prev => prev.filter((_, idx) => idx !== i))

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

                <div className="comment-editor">
                  <div className="form-group">
                    <label>
                      Comment
                      {selectedLines.size > 0 && (
                        <span className="selected-badge">{badgeText(Array.from(selectedLines))}</span>
                      )}
                    </label>
                    <textarea
                      value={commentText}
                      onChange={e => setCommentText(e.target.value)}
                      placeholder={selectedLines.size === 0
                        ? 'Select lines from the poem, then write your analysis here…'
                        : 'Write your analysis for the selected lines…'}
                      rows={5}
                    />
                    <button
                      className="btn-primary btn-add-comment"
                      disabled={!commentText.trim() || selectedLines.size === 0}
                      onClick={addComment}
                    >
                      Add Comment
                    </button>
                  </div>
                  <div className="added-comments">
                    {comments.length === 0 ? (
                      <p className="no-comments">No comments yet. Select lines above and add your analysis.</p>
                    ) : (
                      comments.map((c, i) => (
                        <div key={i} className="added-comment">
                          <div className="added-comment-badge">{badgeText(c.lineNumbers)}</div>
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
            const referencedLines = comment.lineNumbers
              .map(n => poem.lines[n - 1])
              .filter(l => l && l.trim())
            return (
              <div key={i} className="annotated-block">
                {referencedLines.length > 0 && (
                  <blockquote className="annotated-quote">
                    {referencedLines.map((l, j) => (
                      <div key={j}>{l}</div>
                    ))}
                  </blockquote>
                )}
                <p className="annotated-comment-text">{comment.text}</p>
              </div>
            )
          })}
        </div>
      </div>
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
  const [activeCommentIndex, setActiveCommentIndex] = useState(0)
  const [showForm, setShowForm] = useState(false)
  const [editingIndex, setEditingIndex] = useState(null)
  const [mode, setMode] = useState('display')
  const [showExport, setShowExport] = useState(false)
  const [showLoad, setShowLoad] = useState(false)
  const rightColRef = useRef(null)
  const commentRefs = useRef([])
  const transitionTimer = useRef(null)

  const poem = poems[displayedPoemIndex]
  const poemLayout = poem.layout ?? 'side-by-side'
  const activeComment = poem.comments[activeCommentIndex] ?? null
  const highlightedLines = activeComment ? new Set(activeComment.lineNumbers) : new Set()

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

    setActiveCommentIndex(closestIndex)
  }, [])

  useEffect(() => {
    const container = rightColRef.current
    if (!container) return
    container.addEventListener('scroll', updateActiveComment, { passive: true })
    updateActiveComment()
    return () => container.removeEventListener('scroll', updateActiveComment)
  }, [updateActiveComment])

  useEffect(() => {
    setActiveCommentIndex(0)
    if (rightColRef.current) {
      rightColRef.current.scrollTop = 0
    }
    const raf = requestAnimationFrame(updateActiveComment)
    return () => cancelAnimationFrame(raf)
  }, [displayedPoemIndex, updateActiveComment])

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

  const lineBadge = (comment) => {
    const nums = comment.lineNumbers
    if (nums.length === 1) return `Line ${nums[0]}`
    return `Lines ${nums[0]}–${nums[nums.length - 1]}`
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
        {mode === 'display' ? '&#9998; Edit Mode' : '✓ Done'}
      </button>
    </div>
  )

  return (
    <>
      {poemLayout === 'annotated' ? (
        <div className="app app-annotated">
          <div className="annotated-topbar">{selectorBar}</div>
          <AnnotatedLayout poem={poem} fading={fading} studentName={studentName} />
        </div>
      ) : (
        <div className="app">
          <div className="left-col">
            <div className="poem-header">
              {selectorBar}
              <div className={`poem-fade${fading ? ' fading' : ''}`}>
                <h1 className="poem-title">{poem.title}</h1>
                <p className="poem-author">{poem.author}</p>
              </div>
            </div>
            <div className={`poem-body poem-fade${fading ? ' fading' : ''}`}>
              {poem.lines.map((line, i) => (
                <div
                  key={i}
                  className={`poem-line${highlightedLines.has(i + 1) ? ' highlighted' : ''}`}
                >
                  {line || ' '}
                </div>
              ))}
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
                    <div className="comment-badge">{lineBadge(comment)}</div>
                    <p className="comment-text">{comment.text}</p>
                  </div>
                ))}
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

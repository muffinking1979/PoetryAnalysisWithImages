import { useState, useEffect, useRef, useCallback } from 'react'
import './App.css'


const studentName = poems[poems.length - 1];

const FADE_MS = 300

export default function App() {
  const [selectedPoemIndex, setSelectedPoemIndex] = useState(0)
  const [displayedPoemIndex, setDisplayedPoemIndex] = useState(0)
  const [fading, setFading] = useState(false)
  const [activeCommentIndex, setActiveCommentIndex] = useState(0)
  const rightColRef = useRef(null)
  const commentRefs = useRef([])
  const transitionTimer = useRef(null)

  const poem = poems[displayedPoemIndex]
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
    // Initialize on mount
    updateActiveComment()
    return () => container.removeEventListener('scroll', updateActiveComment)
  }, [updateActiveComment])

  // Reset scroll on poem change; refs are managed naturally by React
  useEffect(() => {
    setActiveCommentIndex(0)
    if (rightColRef.current) {
      rightColRef.current.scrollTop = 0
    }
    const raf = requestAnimationFrame(updateActiveComment)
    return () => cancelAnimationFrame(raf)
  }, [displayedPoemIndex, updateActiveComment])

  const lineBadge = (comment) => {
    const nums = comment.lineNumbers
    if (nums.length === 1) return `Line ${nums[0]}`
    return `Lines ${nums[0]}–${nums[nums.length - 1]}`
  }

  return (
    <div className="app">
      <div className="left-col">
        <div className="poem-header">
          <select
            className="poem-selector"
            value={selectedPoemIndex}
            onChange={(e) => handlePoemChange(Number(e.target.value))}
          >
            {poems.map((p, i) => (
              p.title && <option key={i} value={i}>{p.title}</option>
            ))}
          </select>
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
              {line || '\u00A0'}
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
                <p className="comment-text">{comment.text}</p>
              </div>
            ))}
            <div className="comments-spacer" />
          </div>
        </div>
        <div className="bottom-fade" />
      </div>
    </div>
  )
}

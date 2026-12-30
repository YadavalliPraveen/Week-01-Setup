import React, { useState, useEffect, useRef } from 'react'
import { createRoot } from 'react-dom/client'
import {
  ShoppingBag,
  MessagesSquare,
  NotebookPen,
  BookOpen,
  Moon,
  Sun,
  X,
  Play,
} from 'lucide-react'
import './styles.css'
import { week, title, tasks, tracks, art, studentCheck } from './lesson'
import Intro from './Intro'

const icons = [ShoppingBag, MessagesSquare, NotebookPen]
function Lab() {
  const instructions = useRef(null)
  const [tab, change] = useState(0)
  return (
    <>
      <header className="top">
        <div className="lineup">
          <div className="week">
            <span>LAB {String(week).padStart(2, '0')}</span> {title}
          </div>
          <div className="actions">
            <button
              className="headerbtn"
              onClick={() => instructions.current.showModal()}
            >
              <BookOpen size={16} />
              Task
            </button>
          </div>
        </div>
      </header>
      <nav className="trackbar" aria-label="Projects">
        <div className="lineup">
          <strong className="course">
            AMET <span>/</span> React lab
          </strong>
          <div className="switches">
            {tracks.map((name, i) => {
              const Icon = icons[i]
              return (
                <button
                  key={name}
                  aria-pressed={i === tab}
                  onClick={() => change(i)}
                >
                  <Icon size={17} />
                  {name}
                </button>
              )
            })}
          </div>
        </div>
      </nav>
      <dialog ref={instructions} className="help" aria-labelledby="lesson">
        <button
          aria-label="Close"
          className="icon"
          style={{ float: 'right' }}
          onClick={() => instructions.current.close()}
        >
          <X />
        </button>
        <div className="eyebrow">
          Week {week} · {tracks[tab]}
        </div>
        <h2 id="lesson">{title}</h2>
        {tasks[tab].split(/(?=\d\) )/).map((t, i) => (
          <p key={i}>{t}</p>
        ))}
        <hr />
        <b>Try it yourself</b>
        <p>{studentCheck[tab]}</p>
        <button className="action" onClick={() => instructions.current.close()}>
          Back to the project
        </button>
      </dialog>
      <main className="workspace">
        <Intro key={tab} tab={tab} />
      </main>
      <footer>Front End Development using AI (React) · Week {week}</footer>
    </>
  )
}
createRoot(document.querySelector('#root')).render(<Lab />)

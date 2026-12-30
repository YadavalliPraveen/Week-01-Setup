import React, { useState } from 'react'
import { tracks, briefs, plans, art } from './lesson'
export default function Intro({ tab }) {
  const [pos, select] = useState(0)
  const [name, setName] = useState('')
  const plan = plans[tab]
  return (
    <>
      <section className="hero">
        <div>
          <div className="eyebrow">
            {
              [
                'Campus supplies',
                'Student conversations',
                'The campus journal',
              ][tab]
            }
          </div>
          <h1>{tracks[tab]}</h1>
          <p>{briefs[tab][0]}</p>
          <label>
            Your first name
            <input
              placeholder="Type a name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </label>
          <p role="status">
            <b>
              {name.trim() ? 'Hello, ' + name.trim() + '!' : 'Hello, student!'}{' '}
              React is running.
            </b>
          </p>
        </div>
        <img
          className="heroart"
          src={art[['backpack', 'speech-balloon', 'open-book'][tab]]}
          alt=""
        />
      </section>
      <h2>Our five-line brief</h2>
      <ol className="brief">
        {briefs[tab].map((s, i) => (
          <li key={s}>
            <span>0{i + 1}</span>
            {s}
          </li>
        ))}
      </ol>
    </>
  )
}

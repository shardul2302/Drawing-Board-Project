import React from 'react'
import { Tldraw } from 'tldraw'
import 'tldraw/tldraw.css'

function TestComp() {
  return (
    <div style={{ position: 'fixed', inset: 0 }}>
			<Tldraw  persistenceKey="test"/>
		</div>
  )
}

export default TestComp
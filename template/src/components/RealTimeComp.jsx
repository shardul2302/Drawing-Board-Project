import React from 'react'
import { Tldraw } from 'tldraw'
import 'tldraw/tldraw.css'
import { useSyncDemo } from '@tldraw/sync'

function RealTimeComp() {
    	const store = useSyncDemo({ roomId: 'shardulaimerz' })
  return (
    <div style={{ position: 'fixed', inset: 0 }}>
			<Tldraw store={store} />
		</div>
	
  )
}

export default RealTimeComp
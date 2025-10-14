import React from 'react'
import { Tldraw } from 'tldraw'
import 'tldraw/tldraw.css'
import { useSyncDemo } from '@tldraw/sync'
import { useParams } from 'react-router'

function RealTimeComp() {
    let roomid = useParams();
    	const store = useSyncDemo({ roomId: roomid })
  return (
    <div style={{ position: 'fixed', inset: 0 }}>
			<Tldraw store={store} />
		</div>
	
  )
}

export default RealTimeComp
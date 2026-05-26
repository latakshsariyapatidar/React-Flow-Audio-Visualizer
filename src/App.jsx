import {React} from 'react';
import {ReactFlow, Background, Controls} from '@xyflow/react';
import '@xyflow/react/dist/style.css';

export default function App() {
  return (
    <div className = 'w-screen h-screen'>
      <ReactFlow>
        <Background />
        <Controls />
      </ReactFlow>
    </div>
  )
}

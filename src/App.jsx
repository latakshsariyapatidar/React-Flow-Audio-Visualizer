import {React} from 'react';
import {ReactFlow, Background, Controls} from '@xyflow/react';
import '@xyflow/react/dist/style.css';

export default function App() {

  const initialNodes = [
    {
      id: 'n1',
      position : {x: 0, y: 0},
      data: {label: 'Node 1'},
      type: 'input',
      draggable: true,
    },
    {
      id: 'n2',
      position : {x: 100, y: 100},
      data: {label: 'Node 2'},
    }
  ];
  const initialEdges = [
    {
      id: 'n1-n2',
      source: 'n1',
      target: 'n2',
      animated: false,
        label: 'connects with',
        type : 'smoothstep',
    }
  ]


  return (
    <div className = 'w-screen h-screen'>
      <ReactFlow nodes = {initialNodes} edges = {initialEdges} fitView>
        <Background />
        <Controls />
      </ReactFlow>
    </div>
  )
}

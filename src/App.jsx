import {useState, useCallback} from 'react';
import {ReactFlow, Background, Controls, applyEdgeChanges, applyNodeChanges, addEdge, MiniMap} from '@xyflow/react';
import '@xyflow/react/dist/style.css';

export default function App() {

  const initialNodes = [
    {
      id: 'n1',
      position : {x: 0, y: 0},
      data: {label: 'Node 1'},
      type: 'nput',
      draggable: true,
    },
    {
      id: 'n2',
      position : {x: 100, y: 100},
      data: {label: 'Node 2'},
      draggable: true,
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

  const [nodes, setNodes] = useState(initialNodes);
  const [edges, setEdges] = useState(initialEdges);

  const onNodesChange = useCallback((changes) => {
    setNodes((nodesSnapshot) => applyNodeChanges(changes, nodesSnapshot));
  })

  const onEdgeChange = useCallback ((changes) => {
    setEdges((edgesSnapshot) => applyEdgeChanges(changes, edgesSnapshot));
  })

  const onConnect = useCallback((params) => {
    setEdges((edgesSnapshot) => addEdge(params, edgesSnapshot));
  })

  return (
    <div className = 'w-screen h-screen'>
      <ReactFlow nodes = {nodes} edges = {edges} fitView onNodesChange={onNodesChange} onEdgesChange={onEdgeChange} onConnect={onConnect}>
        <MiniMap  nodeStrokeWidth={3} nodeColor={"#000"} maskColor={"rgba(240, 240, 240, 0.6)"} pannable={false}  />
        <Background />
        <Controls />
      </ReactFlow>
    </div>
  )
}


import React from "react";
import { ReactFlow, Background } from "@xyflow/react";
import { shallow } from "zustand/shallow";

import { useStore } from "./store";

const selector = (store) => ({
  nodes: store.nodes,
  edges: store.edges,
  onNodesChange: store.onNodesChange,
  onEdgesChange: store.onEdgesChange,
  addEdge: store.addEdge,
});

// const context = new AudioContext();
// const osc = context.createOscillator();
// const amp = context.createGain();

// osc.connect(amp);
// amp.connect(context.destination);

// osc.start();

// const updateValues =(e) => {
//   const freq = (e.clientX / window.innerWidth) * 1000;
//   const gain = e.clientY / window.innerHeight;

//   osc.frequency.value = freq;
//   amp.gain.value = gain;
// }

// const toggleAudio = () => {
//   if (context.state === 'suspended'){
//     context.resumt();
//   }
//   else{
//     context.suspend();
//   }
// }

// export default function App () {
//   return <div style ={{width : '100vw', height : '100vh'}} onMouseMove = {updateValues} onClick = {toggleAudio}></div>
// }

export default function App() {
  const store = useStore(selector, shallow);
  return (
    <ReactFlow
      nodes={store.nodes}
      edges={store.edges}
      onNodesChange={store.onNodesChange}
      onEdgesChange={store.onEdgesChange}
      onConnect={store.addEdge}
    >
      <Background />
    </ReactFlow>
  );
}

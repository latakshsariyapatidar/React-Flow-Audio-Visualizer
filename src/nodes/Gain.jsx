import { Handle } from '@xyflow/react';
import { useStore } from '../store';
import { shallow } from 'zustand/shallow';

const selector = (id) => (store) => ({
  setGain: (e) => store.updateNode(id, { gain: +e.target.value }),
});

const styles = {
  container: {
    minWidth: 220,
    padding: 12,
    background: 'linear-gradient(180deg,#041022 0%,#071726 100%)',
    color: '#e6eef8',
    borderRadius: 10,
    boxShadow: '0 10px 30px rgba(2,6,23,0.55)',
    fontFamily:
      "Inter, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial",
    fontSize: 13,
    border: '1px solid rgba(255,255,255,0.04)',
  },
  title: {
    margin: 0,
    fontSize: 12,
    fontWeight: 700,
    color: '#7dd3fc',
    textTransform: 'uppercase',
    letterSpacing: '0.12em',
  },
  row: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    marginTop: 8,
  },
  range: {
    flex: 1,
  },
  value: {
    minWidth: 56,
    textAlign: 'right',
    color: '#d6f0ff',
    fontWeight: 600,
  },
};

export default function Gain({ id, data }) {
  const { setGain } = useStore(selector(id), shallow);

  return (
    <div style={styles.container}>
      <Handle type="target" position="top" />

      <p style={styles.title}>Gain</p>

      <div style={styles.row}>
        <input
          className="nodrag"
          type="range"
          min="0"
          max="2"
          step="0.01"
          value={data?.gain ?? 1}
          onChange={setGain}
          style={styles.range}
        />
        <div style={styles.value}>{((data?.gain ?? 1) * 100).toFixed(0)}%</div>
      </div>

      <Handle type="source" position="bottom" />
    </div>
  );
}

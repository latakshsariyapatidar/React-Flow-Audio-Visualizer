import { Handle } from "@xyflow/react";
import { useStore } from "../store";
import { shallow } from "zustand/shallow";

const styles = {
  container: {
    minWidth: 240,
    padding: 12,
    background: "linear-gradient(180deg,#041027 0%,#081428 100%)",
    color: "#e6eef8",
    borderRadius: 10,
    boxShadow: "0 8px 30px rgba(2,6,23,0.6)",
    fontFamily:
      "Inter, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial",
    fontSize: 13,
    border: "1px solid rgba(255,255,255,0.04)",
    overflow: "hidden",
  },
  inner: {
    display: "flex",
    flexDirection: "column",
    gap: 10,
  },
  title: {
    margin: 0,
    fontSize: 12,
    fontWeight: 700,
    color: "#7dd3fc", // soft cyan accent
    textTransform: "uppercase",
    letterSpacing: "0.12em",
  },
  label: {
    display: "flex",
    flexDirection: "column",
    gap: 6,
    color: "#cfe8ff",
    fontSize: 12,
  },
  fieldRow: {
    display: "flex",
    alignItems: "center",
    gap: 10,
  },
  range: {
    flex: 1,
    WebkitAppearance: "none",
    height: 6,
    borderRadius: 999,
    background: "linear-gradient(90deg,#0ea5e9 0%, #60a5fa 100%)",
    outline: "none",
  },
  value: {
    minWidth: 68,
    textAlign: "right",
    color: "#d6f0ff",
    fontVariantNumeric: "tabular-nums",
    fontWeight: 600,
  },
  select: {
    width: "100%",
    padding: "8px 10px",
    borderRadius: 8,
    background: "transparent",
    color: "#e6eef8",
    border: "1px solid rgba(255,255,255,0.06)",
    appearance: "none",
  },
  hint: {
    fontSize: 11,
    color: "rgba(206,232,255,0.6)",
  },
};

const selector = (id) => (store) => ({
  setFrequency: (e) => store.updateNode(id, { frequency: +e.target.value }),
  setType: (e) => store.updateNode(id, { type: e.target.value }),
});

export default function Osc({ id, data }) {
  const { setFrequency, setType } = useStore(selector(id), shallow);
  return (
    <div style={styles.container}>
      <div style={styles.inner}>
        <p style={styles.title}>Oscillator</p>

        <label style={styles.label}>
          <span style={styles.hint}>Frequency</span>
          <div style={styles.fieldRow}>
            <input
              className="nodrag"
              type="range"
              min="0"
              max="1000"
              value={data.frequency}
              onChange={setFrequency}
              style={styles.range}
            />
              <span style={styles.value}>{data.frequency} Hz</span>
          </div>
        </label>

        <label style={styles.label}>
            <span style={styles.hint}>Waveform</span>
          <select className="nodrag" value={data.type} onChange={setType} style={styles.select}>
            <option value="sine">Sine</option>
            <option value="square">Square</option>
            <option value="triangle">Triangle</option>
            <option value="sawtooth">Sawtooth</option>
          </select>
        </label>
      </div>

      <Handle type="source" position="bottom" />
    </div>
  );
}

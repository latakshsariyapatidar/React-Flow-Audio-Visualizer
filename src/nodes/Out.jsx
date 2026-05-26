import { Handle } from '@xyflow/react';
import { shallow } from 'zustand/shallow';
import { useStore } from '../store';

const selector = (store) => ({
    isRunning: store.isRunning,
    toggleAudio: store.toggleAudio,
});

const styles = {
    container: {
        minWidth: 220,
        padding: 12,
        background: 'linear-gradient(180deg,#031424 0%,#071a2b 100%)',
        color: '#e6eef8',
        borderRadius: 10,
        boxShadow: '0 10px 30px rgba(2,6,23,0.55)',
        fontFamily:
            "Inter, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial",
        fontSize: 13,
        border: '1px solid rgba(255,255,255,0.04)',
    },
    header: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: 8,
    },
    title: {
        margin: 0,
        fontSize: 12,
        fontWeight: 700,
        color: '#7dd3fc',
        textTransform: 'uppercase',
        letterSpacing: '0.12em',
    },
    controls: {
        marginTop: 10,
        display: 'flex',
        gap: 8,
        alignItems: 'center',
    },
    button: {
        padding: '8px 12px',
        borderRadius: 8,
        background: 'linear-gradient(180deg, rgba(125,211,252,0.12), rgba(96,165,250,0.06))',
        color: '#e6eef8',
        border: '1px solid rgba(125,211,252,0.12)',
        cursor: 'pointer',
        fontWeight: 600,
    },
    status: {
        fontSize: 12,
        color: 'rgba(206,232,255,0.8)',
    },
};

export default function Out({ id, data }) {
    const { isRunning, toggleAudio } = useStore(selector, shallow);

    return (
        <div style={styles.container}>
            <Handle type="target" position="top" />

            <div style={styles.header}>
                <p style={styles.title}>Output</p>
            </div>

            <div style={styles.controls}>
                <button style={styles.button} className="nodrag" onClick={toggleAudio}>
                    {isRunning ? 'Stop' : 'Start'}
                </button>

                <div style={styles.status}>{isRunning ? 'Running' : 'Stopped'}</div>
            </div>
        </div>
    );
}
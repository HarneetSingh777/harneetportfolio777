import React, { useRef, useState, useEffect } from 'react';

const COLORS = ['#000000', '#ffffff', '#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff', '#00ffff'];

export const PaintApp: React.FC = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [color, setColor] = useState('#000000');
    const [isDrawing, setIsDrawing] = useState(false);
    const [brushSize, setBrushSize] = useState(5);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (canvas) {
            canvas.width = 600;
            canvas.height = 400;
            const ctx = canvas.getContext('2d');
            if (ctx) {
                ctx.fillStyle = '#ffffff';
                ctx.fillRect(0, 0, canvas.width, canvas.height);
            }
        }
    }, []);

    const startDrawing = (e: React.PointerEvent<HTMLCanvasElement>) => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        e.currentTarget.setPointerCapture(e.pointerId);
        setIsDrawing(true);
        const rect = canvas.getBoundingClientRect();
        ctx.beginPath();
        ctx.moveTo(e.clientX - rect.left, e.clientY - rect.top);
    };

    const draw = (e: React.PointerEvent<HTMLCanvasElement>) => {
        if (!isDrawing) return;
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const rect = canvas.getBoundingClientRect();
        ctx.lineTo(e.clientX - rect.left, e.clientY - rect.top);
        ctx.strokeStyle = color;
        ctx.lineWidth = brushSize;
        ctx.lineCap = 'round';
        ctx.stroke();
    };

    const stopDrawing = (e: React.PointerEvent<HTMLCanvasElement>) => {
        e.currentTarget.releasePointerCapture(e.pointerId);
        setIsDrawing(false);
    };

    const clearCanvas = () => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%', backgroundColor: '#c0c0c0', padding: '2px' }}>
            {/* Toolbar */}
            <div style={{
                display: 'flex',
                gap: '8px',
                padding: '4px',
                backgroundColor: '#c0c0c0',
                borderBottom: '2px solid #808080',
                marginBottom: '4px'
            }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', width: '130px', gap: '2px', border: '2px inset #fff', padding: '2px' }}>
                    {COLORS.map(c => (
                        <div
                            key={c}
                            onClick={() => setColor(c)}
                            style={{
                                width: '28px',
                                height: '28px',
                                backgroundColor: c,
                                border: color === c ? '2px inset #fff' : '2px outset #fff',
                                cursor: 'pointer'
                            }}
                        />
                    ))}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <button
                        onClick={clearCanvas}
                        style={{
                            fontFamily: 'Pixelify Sans',
                            border: '2px outset #fff',
                            backgroundColor: '#c0c0c0',
                            cursor: 'pointer',
                            fontSize: '12px',
                            padding: '4px'
                        }}
                    >
                        Clear
                    </button>
                    <div style={{ fontFamily: 'Pixelify Sans', fontSize: '10px' }}>Size: {brushSize}px</div>
                    <input
                        type="range"
                        min="1"
                        max="20"
                        value={brushSize}
                        onChange={(e) => setBrushSize(Number(e.target.value))}
                        style={{ width: '60px' }}
                    />
                </div>
            </div>

            {/* Canvas Area */}
            <div style={{
                flex: 1,
                border: '2px inset #808080',
                overflow: 'auto',
                backgroundColor: '#808080',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center'
            }}>
                <canvas
                    ref={canvasRef}
                    onPointerDown={startDrawing}
                    onPointerMove={draw}
                    onPointerUp={stopDrawing}
                    onPointerLeave={stopDrawing}
                    style={{ cursor: 'crosshair', backgroundColor: '#fff', touchAction: 'none' }}
                />
            </div>
        </div>
    );
};

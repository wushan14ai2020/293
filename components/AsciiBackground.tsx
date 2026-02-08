
import React, { useState, useEffect, useRef } from 'react';

// Snippets extracted directly from the reference image
const codeSnippets = [
  "y n a m i c [ i ]",
  "i f   s   i s",
  "o n e   e l s e",
  "f o r   i",
  "s",
  "e   u   m   e",
  "a t e   ( s   t a",
  "i c ) ]   d e f",
  "o f t m a x ( x ,",
  "x i s = - 1 ) :   x",
  "-   t f . r e d u c e",
  "m a x ( x ,   a x i s = a x",
  "s ,   k e e p d i m s",
  "T r u e )   e x",
  "=   t f . e x p (",
  ")   r e t u r n   e x",
  "t f . r e d u c e _ s u",
  "( e x ,   a x i s = a x i s ,",
  "d   e",
  "f   s h a p",
  "e _ l i s t (",
  "x ) : \" \" \" D e a d",
  "l   w i t h   d",
  "a m i c   s h a p",
  "n   t e n s o r f l o w",
  "c l e a n l y . \" \" \"   s t a",
  "t i c   =   x . s h a p",
  "a s _ l i s t ( )",
  "d y n a m i c",
  "=   t f . s h",
  "e ( x )",
  "e t",
  "d",
  "N",
  "s",
  "i",
  "n",
  "r",
  "t",
  "s",
  "i",
  "=",
  "x",
  "/",
  "m"
];

export const AsciiBackground: React.FC = () => {
  const [mousePos, setMousePos] = useState({ x: -1000, y: -1000 });
  const [grid, setGrid] = useState<string[][]>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Creating a dense grid but with sparse selection to mimic the visual clusters in the image
    const rows = 45; 
    const cols = 12;
    const newGrid = [];
    
    for (let r = 0; r < rows; r++) {
      const row = [];
      for (let c = 0; c < cols; c++) {
        // High density of "empty" or "spaced" content to allow the blobs to breathe
        const shouldShow = Math.random() > 0.7;
        row.push(shouldShow ? codeSnippets[Math.floor(Math.random() * codeSnippets.length)] : "");
      }
      newGrid.push(row);
    }
    setGrid(newGrid);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div 
      ref={containerRef}
      className="fixed inset-0 pointer-events-none select-none overflow-hidden bg-[#3dbcf4]"
      style={{ zIndex: 0 }}
    >
      {/* 
        PRECISE MESH GRADIENT BLOBS 
        Matching the colors and placement of the reference image 
      */}
      
      {/* Top Left: Soft Cyan/Blue */}
      <div className="absolute top-[5%] left-[-10%] w-[60vw] h-[60vw] bg-[#62e5f3] opacity-80 blur-[120px] rounded-full" />
      
      {/* Top Right: Large Orange/Coral/Yellow area */}
      <div className="absolute top-[-10%] right-[0%] w-[55vw] h-[55vw] bg-[#fb816b] opacity-60 blur-[130px] rounded-full" />
      <div className="absolute top-[10%] right-[5%] w-[35vw] h-[35vw] bg-[#fde047] opacity-40 blur-[100px] rounded-full" />
      
      {/* Bottom Left: Lime Green */}
      <div className="absolute bottom-[0%] left-[-5%] w-[50vw] h-[50vw] bg-[#bef264] opacity-50 blur-[140px] rounded-full" />
      
      {/* Bottom Right: Purple/Pink */}
      <div className="absolute bottom-[-10%] right-[0%] w-[45vw] h-[45vw] bg-[#c084fc] opacity-45 blur-[130px] rounded-full" />
      
      {/* Center Soft Purple Blob */}
      <div className="absolute top-[35%] left-[25%] w-[40vw] h-[40vw] bg-[#a855f7] opacity-25 blur-[150px] rounded-full" />

      {/* 
        OpenAI Codex-style Reveal Effect 
        This div contains the code snippet grid.
        The masking creates the "reveal" on mouse move.
      */}
      <div 
        className="absolute inset-0 flex flex-col justify-between py-10"
        style={{
          // Fluid mask for the reveal effect
          WebkitMaskImage: `radial-gradient(circle 450px at ${mousePos.x}px ${mousePos.y}px, rgba(0,0,0,1) 0%, rgba(0,0,0,0.6) 50%, rgba(0,0,0,0) 100%)`,
          maskImage: `radial-gradient(circle 450px at ${mousePos.x}px ${mousePos.y}px, rgba(0,0,0,1) 0%, rgba(0,0,0,0.6) 50%, rgba(0,0,0,0) 100%)`,
        }}
      >
        {grid.map((row, rIdx) => (
          <div key={rIdx} className="flex justify-around items-center w-full px-12">
            {row.map((snippet, sIdx) => (
              <span 
                key={sIdx} 
                className="mono text-[11px] text-white/90 font-bold whitespace-nowrap"
                style={{ 
                  // Loose letter-spacing to match the image
                  letterSpacing: '0.4em', 
                  opacity: snippet ? 0.9 : 0,
                  transform: `translate(${Math.random() * 10 - 5}px, ${Math.random() * 10 - 5}px)`
                }}
              >
                {snippet}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

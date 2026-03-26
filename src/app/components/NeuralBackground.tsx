import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  energy: number;
}

export function NeuralBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const nodesRef = useRef<Node[]>([]);
  const animationFrameRef = useRef<number>();
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initNodes();
    };

    const initNodes = () => {
      const nodeCount = Math.floor((canvas.width * canvas.height) / 12000);
      nodesRef.current = Array.from({ length: nodeCount }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        energy: Math.random(),
      }));
    };

    const drawNode = (node: Node) => {
      if (!ctx) return;
      
      // Pulsing effect
      const pulseSize = 2 + Math.sin(Date.now() * 0.005 + node.energy * 10) * 0.5;
      
      // Glow effect
      const gradient = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, pulseSize * 3);
      gradient.addColorStop(0, `rgba(37, 99, 235, ${0.8 * node.energy})`);
      gradient.addColorStop(0.5, `rgba(37, 99, 235, ${0.4 * node.energy})`);
      gradient.addColorStop(1, 'rgba(37, 99, 235, 0)');
      
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(node.x, node.y, pulseSize * 3, 0, Math.PI * 2);
      ctx.fill();
      
      // Core
      ctx.beginPath();
      ctx.arc(node.x, node.y, pulseSize, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(96, 165, 250, ${node.energy})`;
      ctx.fill();
    };

    const drawConnection = (node1: Node, node2: Node, distance: number, maxDistance: number) => {
      if (!ctx) return;
      const opacity = (1 - distance / maxDistance) * Math.min(node1.energy, node2.energy);
      
      // Gradient line
      const gradient = ctx.createLinearGradient(node1.x, node1.y, node2.x, node2.y);
      gradient.addColorStop(0, `rgba(37, 99, 235, ${opacity * 0.3})`);
      gradient.addColorStop(0.5, `rgba(96, 165, 250, ${opacity * 0.5})`);
      gradient.addColorStop(1, `rgba(37, 99, 235, ${opacity * 0.3})`);
      
      ctx.beginPath();
      ctx.moveTo(node1.x, node1.y);
      ctx.lineTo(node2.x, node2.y);
      ctx.strokeStyle = gradient;
      ctx.lineWidth = 1.5;
      ctx.stroke();
      
      // Energy pulse along connection
      const pulsePosition = (Date.now() * 0.001) % 1;
      const pulseX = node1.x + (node2.x - node1.x) * pulsePosition;
      const pulseY = node1.y + (node2.y - node1.y) * pulsePosition;
      
      if (opacity > 0.3) {
        ctx.beginPath();
        ctx.arc(pulseX, pulseY, 2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(147, 197, 253, ${opacity})`;
        ctx.fill();
      }
    };

    const animate = () => {
      if (!ctx || !canvas) return;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const maxDistance = 180;
      const time = Date.now() * 0.001;

      // Update and draw nodes
      nodesRef.current.forEach((node, index) => {
        node.x += node.vx;
        node.y += node.vy;

        // Bounce off edges with damping
        if (node.x < 0 || node.x > canvas.width) {
          node.vx *= -0.95;
          node.x = Math.max(0, Math.min(canvas.width, node.x));
        }
        if (node.y < 0 || node.y > canvas.height) {
          node.vy *= -0.95;
          node.y = Math.max(0, Math.min(canvas.height, node.y));
        }

        // Mouse attraction/repulsion
        const dx = mouseRef.current.x - node.x;
        const dy = mouseRef.current.y - node.y;
        const distToMouse = Math.sqrt(dx * dx + dy * dy);
        
        if (distToMouse < 250) {
          const force = (250 - distToMouse) / 250;
          node.vx += dx * force * 0.0001;
          node.vy += dy * force * 0.0001;
          node.energy = Math.min(1, node.energy + 0.02);
        } else {
          node.energy = Math.max(0.3, node.energy - 0.005);
        }
        
        // Velocity damping
        node.vx *= 0.99;
        node.vy *= 0.99;
        
        // Energy oscillation
        node.energy += Math.sin(time + index) * 0.01;
        node.energy = Math.max(0.2, Math.min(1, node.energy));

        drawNode(node);
      });

      // Draw connections
      for (let i = 0; i < nodesRef.current.length; i++) {
        for (let j = i + 1; j < nodesRef.current.length; j++) {
          const node1 = nodesRef.current[i];
          const node2 = nodesRef.current[j];
          const dx = node1.x - node2.x;
          const dy = node1.y - node2.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < maxDistance) {
            drawConnection(node1, node2, distance, maxDistance);
          }
        }
      }

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handleMouseMove);
    resize();
    animate();

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  return (
    <>
      <motion.canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2 }}
      />
      
      {/* Additional visual layers */}
      <motion.div
        className="fixed inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(circle at 50% 50%, rgba(37, 99, 235, 0.05) 0%, transparent 50%)',
        }}
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
    </>
  );
}
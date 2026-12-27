"use client";

import { useEffect, useRef } from "react";

const POINTS = 44;
const PIN_X = 14;
const GRAB_RADIUS = 36;

interface Point {
  x: number;
  y: number;
  previousX: number;
  previousY: number;
  restX: number;
  restY: number;
}

/** Fio preso por dois alfinetes, que a pessoa pode puxar e soltar. */
export function PluckThread() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    let width = 0;
    let height = 0;
    let points: Point[] = [];
    let segment = 0;
    let grabbed = -1;
    let pointer = { x: 0, y: 0 };
    let frame = 0;

    const strokeThread = (
      offsetX: number,
      offsetY: number,
      color: string,
      lineWidth: number,
      dash: number[] = [],
    ) => {
      context.beginPath();
      context.moveTo(points[0].x + offsetX, points[0].y + offsetY);
      for (let i = 1; i < POINTS - 1; i++) {
        const point = points[i];
        const next = points[i + 1];
        context.quadraticCurveTo(
          point.x + offsetX,
          point.y + offsetY,
          (point.x + next.x) / 2 + offsetX,
          (point.y + next.y) / 2 + offsetY,
        );
      }
      const last = points[POINTS - 1];
      context.lineTo(last.x + offsetX, last.y + offsetY);
      context.strokeStyle = color;
      context.lineWidth = lineWidth;
      context.setLineDash(dash);
      context.stroke();
    };

    const drawPin = (x: number, y: number) => {
      const shine = context.createRadialGradient(x - 3, y - 4, 1, x, y, 10);
      shine.addColorStop(0, "#fff3c0");
      shine.addColorStop(0.35, "#f2c53d");
      shine.addColorStop(1, "#b98512");
      context.beginPath();
      context.arc(x + 2, y + 6, 9, 0, Math.PI * 2);
      context.fillStyle = "rgba(0,0,0,.25)";
      context.fill();
      context.beginPath();
      context.arc(x, y, 9, 0, Math.PI * 2);
      context.fillStyle = shine;
      context.fill();
    };

    const draw = () => {
      context.clearRect(0, 0, width, height);
      context.lineCap = "round";
      context.lineJoin = "round";
      strokeThread(3, 13, "rgba(0,0,0,.14)", 11);
      strokeThread(2, 9, "rgba(0,0,0,.2)", 7);
      strokeThread(0, 0.8, "#a83d17", 8);
      strokeThread(0, -0.3, "#f0703c", 6.2);
      strokeThread(0, -1, "#ffb58a", 2.2, [4, 7]);
      context.setLineDash([]);
      drawPin(points[0].x, points[0].y);
      drawPin(points[POINTS - 1].x, points[POINTS - 1].y);
    };

    const layOut = () => {
      const bounds = canvas.getBoundingClientRect();
      const density = Math.min(2, window.devicePixelRatio || 1);
      width = bounds.width;
      height = bounds.height;
      canvas.width = width * density;
      canvas.height = height * density;
      context.setTransform(density, 0, 0, density, 0, 0);
      const span = width - PIN_X * 2;
      points = Array.from({ length: POINTS }, (_, i) => {
        const u = i / (POINTS - 1);
        const x = PIN_X + span * u;
        const y = height * 0.36 + Math.sin(u * Math.PI) * 18;
        return { x, y, previousX: x, previousY: y, restX: x, restY: y };
      });
      segment = span / (POINTS - 1);
      draw();
    };

    const step = () => {
      let energy = 0;
      for (let i = 1; i < POINTS - 1; i++) {
        const point = points[i];
        const velocityX = (point.x - point.previousX) * 0.955;
        const velocityY = (point.y - point.previousY) * 0.955;
        point.previousX = point.x;
        point.previousY = point.y;
        point.x += velocityX + (point.restX - point.x) * 0.03;
        point.y += velocityY + (point.restY - point.y) * 0.03;
        energy += Math.abs(velocityX) + Math.abs(velocityY);
      }
      for (let pass = 0; pass < 12; pass++) {
        if (grabbed > 0) {
          points[grabbed].x = pointer.x;
          points[grabbed].y = pointer.y;
        }
        for (let i = 0; i < POINTS - 1; i++) {
          const a = points[i];
          const b = points[i + 1];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const distance = Math.hypot(dx, dy) || 1;
          if (distance <= segment) continue;
          const pull = ((distance - segment) / distance) * 0.25;
          if (i > 0) {
            a.x += dx * pull;
            a.y += dy * pull;
          }
          if (i < POINTS - 2) {
            b.x -= dx * pull;
            b.y -= dy * pull;
          }
        }
      }
      draw();
      frame = grabbed > 0 || energy > 0.4 ? requestAnimationFrame(step) : 0;
    };

    const start = () => {
      if (!frame) frame = requestAnimationFrame(step);
    };

    const trackPointer = (event: PointerEvent) => {
      const bounds = canvas.getBoundingClientRect();
      pointer = { x: event.clientX - bounds.left, y: event.clientY - bounds.top };
    };

    const nearestPoint = (x: number, y: number) => {
      let nearest = -1;
      let best = GRAB_RADIUS;
      for (let i = 1; i < POINTS - 1; i++) {
        const distance = Math.hypot(points[i].x - x, points[i].y - y);
        if (distance < best) {
          best = distance;
          nearest = i;
        }
      }
      return nearest;
    };

    const onPointerDown = (event: PointerEvent) => {
      trackPointer(event);
      grabbed = nearestPoint(pointer.x, pointer.y);
      if (grabbed < 0) return;
      canvas.setPointerCapture(event.pointerId);
      canvas.classList.add("is-grabbed");
      start();
    };
    const onPointerMove = (event: PointerEvent) => {
      if (grabbed > 0) trackPointer(event);
    };
    const onRelease = () => {
      if (grabbed < 0) return;
      grabbed = -1;
      canvas.classList.remove("is-grabbed");
      start();
    };
    // No toque, só bloqueia a rolagem quando o dedo começa em cima do fio.
    const onTouchStart = (event: TouchEvent) => {
      const bounds = canvas.getBoundingClientRect();
      const touch = event.touches[0];
      if (nearestPoint(touch.clientX - bounds.left, touch.clientY - bounds.top) > 0) {
        event.preventDefault();
      }
    };

    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerup", onRelease);
    canvas.addEventListener("pointercancel", onRelease);
    canvas.addEventListener("touchstart", onTouchStart, { passive: false });
    const observer = new ResizeObserver(layOut);
    observer.observe(canvas);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerup", onRelease);
      canvas.removeEventListener("pointercancel", onRelease);
      canvas.removeEventListener("touchstart", onTouchStart);
    };
  }, []);

  return <canvas ref={canvasRef} className="pluck" aria-hidden="true" />;
}

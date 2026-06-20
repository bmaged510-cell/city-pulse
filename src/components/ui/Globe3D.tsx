"use client";

import { useEffect, useRef } from "react";
import type { City } from "@/types";

interface Globe3DProps {
  cities: City[];
  onCityClick?: (city: City) => void;
}

export default function Globe3D({ cities, onCityClick }: Globe3DProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const rotationRef = useRef(0);

  useEffect(() => {
    if (!canvasRef.current || cities.length === 0) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const size = Math.min(canvas.parentElement?.clientWidth || 600, canvas.parentElement?.clientHeight || 600);
    canvas.width = size;
    canvas.height = size;
    const cx = size / 2;
    const cy = size / 2;
    const radius = size * 0.42;

    const latLngToXY = (lat: number, lng: number, rotation: number) => {
      const phi = (90 - lat) * (Math.PI / 180);
      const theta = (lng + rotation) * (Math.PI / 180);
      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.cos(phi);
      const z = radius * Math.sin(phi) * Math.sin(theta);
      return { x: cx + x, y: cy - y, z };
    };

    const draw = () => {
      ctx.clearRect(0, 0, size, size);

      // Outer glow
      const glow = ctx.createRadialGradient(cx, cy, radius * 0.8, cx, cy, radius * 1.3);
      glow.addColorStop(0, "rgba(79,124,255,0.0)");
      glow.addColorStop(0.5, "rgba(79,124,255,0.04)");
      glow.addColorStop(1, "rgba(79,124,255,0.0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.3, 0, Math.PI * 2);
      ctx.fill();

      // Globe base
      const globeGrad = ctx.createRadialGradient(cx - radius * 0.3, cy - radius * 0.3, 0, cx, cy, radius);
      globeGrad.addColorStop(0, "#1a1a2e");
      globeGrad.addColorStop(0.5, "#0d0d18");
      globeGrad.addColorStop(1, "#050510");
      ctx.fillStyle = globeGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fill();

      // Globe border glow
      ctx.strokeStyle = "rgba(79,124,255,0.3)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.stroke();

      // Grid lines - latitude
      for (let lat = -60; lat <= 60; lat += 30) {
        ctx.beginPath();
        ctx.strokeStyle = "rgba(79,124,255,0.08)";
        ctx.lineWidth = 0.5;
        for (let lng = -180; lng <= 180; lng += 5) {
          const { x, y, z } = latLngToXY(lat, lng, rotationRef.current);
          if (z > 0) {
            if (lng === -180) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
        }
        ctx.stroke();
      }

      // Grid lines - longitude
      for (let lng = 0; lng < 360; lng += 30) {
        ctx.beginPath();
        ctx.strokeStyle = "rgba(79,124,255,0.08)";
        ctx.lineWidth = 0.5;
        for (let lat = -90; lat <= 90; lat += 5) {
          const { x, y, z } = latLngToXY(lat, lng, rotationRef.current);
          if (z > 0) {
            if (lat === -90) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
        }
        ctx.stroke();
      }

      // City dots
      cities.forEach(city => {
        const { x, y, z } = latLngToXY(city.lat, city.lng, rotationRef.current);
        if (z > 0) {
          // Pulse ring
          const pulseSize = 4 + Math.sin(Date.now() / 500 + city.lat) * 2;
          ctx.beginPath();
          ctx.arc(x, y, pulseSize, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(79,124,255,0.15)";
          ctx.fill();

          // Dot
          ctx.beginPath();
          ctx.arc(x, y, 2.5, 0, Math.PI * 2);
          ctx.fillStyle = z > radius * 0.5 ? "#7c3aed" : "#4f7cff";
          ctx.fill();

          ctx.beginPath();
          ctx.arc(x, y, 1.5, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(255,255,255,0.9)";
          ctx.fill();
        }
      });

      // Highlight shine
      const shine = ctx.createRadialGradient(cx - radius * 0.4, cy - radius * 0.4, 0, cx - radius * 0.4, cy - radius * 0.4, radius * 0.8);
      shine.addColorStop(0, "rgba(255,255,255,0.06)");
      shine.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = shine;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fill();

      rotationRef.current += 0.15;
      animRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => cancelAnimationFrame(animRef.current);
  }, [cities]);

  return (
    <canvas
      ref={canvasRef}
      style={{ width: "100%", height: "100%", display: "block" }}
    />
  );
}
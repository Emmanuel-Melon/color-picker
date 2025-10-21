import React, { useState, useRef, useEffect } from 'react';

interface ColorPickerProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  className?: string;
}

export function ColorPicker({ label, value, onChange, className = '' }: ColorPickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [hue, setHue] = useState(228);
  const [saturation, setSaturation] = useState(77);
  const [lightness, setLightness] = useState(66);
  const [rgb, setRgb] = useState({ r: 102, g: 126, b: 234 });
  const [isDraggingHueSat, setIsDraggingHueSat] = useState(false);
  const [isDraggingHue, setIsDraggingHue] = useState(false);
  
  const hueSatRef = useRef<HTMLDivElement>(null);
  const hueSliderRef = useRef<HTMLDivElement>(null);
  const pickerRef = useRef<HTMLDivElement>(null);

  // Initialize from prop value
  useEffect(() => {
    if (value && value.startsWith('#')) {
      const r = parseInt(value.slice(1, 3), 16);
      const g = parseInt(value.slice(3, 5), 16);
      const b = parseInt(value.slice(5, 7), 16);
      if (!isNaN(r) && !isNaN(g) && !isNaN(b)) {
        setRgb({ r, g, b });
        const hsl = rgbToHsl(r, g, b);
        setHue(hsl[0]);
        setSaturation(hsl[1]);
        setLightness(hsl[2]);
      }
    }
  }, [value]);

  // Close picker when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (pickerRef.current && !pickerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [isOpen]);

  function rgbToHsl(r: number, g: number, b: number): [number, number, number] {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h = 0, s;
    const l = (max + min) / 2;

    if (max === min) {
      h = s = 0;
    } else {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
        case g: h = ((b - r) / d + 2) / 6; break;
        case b: h = ((r - g) / d + 4) / 6; break;
      }
    }
    return [Math.round(h * 360), Math.round(s * 100), Math.round(l * 100)];
  }

  function hslToRgb(h: number, s: number, l: number): [number, number, number] {
    h /= 360; s /= 100; l /= 100;
    let r, g, b;

    if (s === 0) {
      r = g = b = l;
    } else {
      const hue2rgb = (p: number, q: number, t: number) => {
        if (t < 0) t += 1;
        if (t > 1) t -= 1;
        if (t < 1/6) return p + (q - p) * 6 * t;
        if (t < 1/2) return q;
        if (t < 2/3) return p + (q - p) * (2/3 - t) * 6;
        return p;
      };
      const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
      const p = 2 * l - q;
      r = hue2rgb(p, q, h + 1/3);
      g = hue2rgb(p, q, h);
      b = hue2rgb(p, q, h - 1/3);
    }
    return [Math.round(r * 255), Math.round(g * 255), Math.round(b * 255)];
  }

  function rgbToHex(r: number, g: number, b: number): string {
    return '#' + [r, g, b].map(x => {
      const hex = x.toString(16);
      return hex.length === 1 ? '0' + hex : hex;
    }).join('');
  }

  function updateColorFromHsl(h: number, s: number, l: number) {
    const [r, g, b] = hslToRgb(h, s, l);
    setRgb({ r, g, b });
    setHue(h);
    setSaturation(s);
    setLightness(l);
    onChange(rgbToHex(r, g, b));
  }

  function updateColorFromRgb(r: number, g: number, b: number) {
    setRgb({ r, g, b });
    const [h, s, l] = rgbToHsl(r, g, b);
    setHue(h);
    setSaturation(s);
    setLightness(l);
    onChange(rgbToHex(r, g, b));
  }

  function handleHueSatPicker(e: React.MouseEvent | MouseEvent) {
    if (!hueSatRef.current) return;
    const rect = hueSatRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const y = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));

    const newSat = Math.round(x * 100);
    const newLight = Math.round((1 - y) * 50);
    updateColorFromHsl(hue, newSat, newLight);
  }

  function handleHueSlider(e: React.MouseEvent | MouseEvent) {
    if (!hueSliderRef.current) return;
    const rect = hueSliderRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const newHue = Math.round(x * 360);
    updateColorFromHsl(newHue, saturation, lightness);
  }

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isDraggingHueSat) handleHueSatPicker(e);
      if (isDraggingHue) handleHueSlider(e);
    };

    const handleMouseUp = () => {
      setIsDraggingHueSat(false);
      setIsDraggingHue(false);
    };

    if (isDraggingHueSat || isDraggingHue) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDraggingHueSat, isDraggingHue, hue, saturation, lightness]);

  const currentColor = rgbToHex(rgb.r, rgb.g, rgb.b);
  const hueSatBackground = `linear-gradient(to top, black, transparent), linear-gradient(to right, white, hsl(${hue}, 100%, 50%))`;

  return (
    <div className={`space-y-2 ${className}`}>
      <label className="text-sm font-medium">{label}</label>
      <div className="relative" ref={pickerRef}>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="h-10 w-16 rounded-md border-2 border-gray-300 cursor-pointer transition-all hover:border-gray-400"
            style={{ backgroundColor: currentColor }}
          />
          <input
            type="text"
            value={currentColor}
            onChange={(e) => onChange(e.target.value)}
            className="flex-1 h-10 px-3 rounded-md border-2 border-gray-300 focus:border-blue-500 focus:outline-none"
          />
        </div>

        {isOpen && (
          <div className="absolute bottom-full mb-2 left-0 z-50 bg-white rounded-lg shadow-2xl p-4 w-80 border border-gray-200"
               style={{ transform: 'translateY(-10px)' }}>
            {/* Color Display */}
            <div
              className="w-full h-24 rounded-lg mb-4 border-2 border-gray-100"
              style={{ backgroundColor: currentColor }}
            />

            {/* Hue/Saturation Picker */}
            <div className="mb-4">
              <div
                ref={hueSatRef}
                className="relative w-full h-40 rounded-lg cursor-crosshair"
                style={{ background: hueSatBackground }}
                onMouseDown={(e) => {
                  setIsDraggingHueSat(true);
                  handleHueSatPicker(e);
                }}
              >
                <div
                  className="absolute w-4 h-4 border-2 border-white rounded-full shadow-lg pointer-events-none"
                  style={{
                    left: `${saturation}%`,
                    top: `${100 - lightness * 2}%`,
                    transform: 'translate(-50%, -50%)',
                    boxShadow: '0 0 0 1px rgba(0,0,0,0.3), 0 2px 4px rgba(0,0,0,0.2)'
                  }}
                />
              </div>
            </div>

            {/* Hue Slider */}
            <div className="mb-4">
              <div
                ref={hueSliderRef}
                className="relative w-full h-4 rounded-full cursor-pointer"
                style={{
                  background: 'linear-gradient(to right, hsl(0, 100%, 50%), hsl(60, 100%, 50%), hsl(120, 100%, 50%), hsl(180, 100%, 50%), hsl(240, 100%, 50%), hsl(300, 100%, 50%), hsl(360, 100%, 50%))'
                }}
                onMouseDown={(e) => {
                  setIsDraggingHue(true);
                  handleHueSlider(e);
                }}
              >
                <div
                  className="absolute w-5 h-5 bg-white border-2 border-gray-800 rounded-full top-1/2 shadow-md cursor-grab active:cursor-grabbing"
                  style={{
                    left: `${(hue / 360) * 100}%`,
                    transform: 'translate(-50%, -50%)'
                  }}
                />
              </div>
            </div>

            {/* RGB Inputs */}
            <div className="grid grid-cols-3 gap-2 mb-4">
              <div>
                <label className="text-xs text-gray-600 block mb-1">R</label>
                <input
                  type="number"
                  min="0"
                  max="255"
                  value={rgb.r}
                  onChange={(e) => updateColorFromRgb(parseInt(e.target.value) || 0, rgb.g, rgb.b)}
                  className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:border-blue-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="text-xs text-gray-600 block mb-1">G</label>
                <input
                  type="number"
                  min="0"
                  max="255"
                  value={rgb.g}
                  onChange={(e) => updateColorFromRgb(rgb.r, parseInt(e.target.value) || 0, rgb.b)}
                  className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:border-blue-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="text-xs text-gray-600 block mb-1">B</label>
                <input
                  type="number"
                  min="0"
                  max="255"
                  value={rgb.b}
                  onChange={(e) => updateColorFromRgb(rgb.r, rgb.g, parseInt(e.target.value) || 0)}
                  className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:border-blue-500 focus:outline-none"
                />
              </div>
            </div>

            {/* Color Values */}
            <div className="space-y-2 bg-gray-50 rounded-lg p-3 text-xs font-mono">
              <div className="flex justify-between items-center">
                <span className="text-gray-600 font-bold">HEX:</span>
                <span className="text-gray-900">{currentColor}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600 font-bold">RGB:</span>
                <span className="text-gray-900">rgb({rgb.r}, {rgb.g}, {rgb.b})</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600 font-bold">HSL:</span>
                <span className="text-gray-900">hsl({hue}, {saturation}%, {lightness}%)</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
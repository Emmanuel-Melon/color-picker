interface RenderOptions {
  title: string;
  subtitle?: string;
  author?: string;
  bgColor: string;
  textColor: string;
  type: 'blog' | 'book';
}

export const renderCoverToCanvas = ({
  title,
  author,
  subtitle = '',
  bgColor,
  textColor,
  type
}: RenderOptions): HTMLCanvasElement => {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  
  if (!ctx) return canvas;
  
  // Set dimensions based on cover type
  if (type === 'blog') {
    canvas.width = 1200;
    canvas.height = 630; // Standard blog cover dimensions
  } else {
    canvas.width = 800;
    canvas.height = 1200; // Standard book cover dimensions (2:3 ratio)
  }
  
  // Draw background
  ctx.fillStyle = bgColor;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  
  // Set text style based on cover type
  if (type === 'blog') {
    ctx.fillStyle = textColor;
    ctx.font = 'bold 60px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
  } else {
    ctx.fillStyle = textColor;
    ctx.font = 'bold 80px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
  }
  
  // Wrap text function
  const wrapText = (
    text: string, 
    x: number,
    y: number, 
    maxWidth: number, 
    lineHeight: number, 
    maxLines: number = 3
  ): number => {
    const words = text.split(' ');
    let line = '';
    let lineCount = 0;
    
    for (let n = 0; n < words.length; n++) {
      const testLine = line + words[n] + ' ';
      const metrics = ctx.measureText(testLine);
      const testWidth = metrics.width;
      
      if ((testWidth > maxWidth && n > 0) || lineCount >= maxLines - 1) {
        ctx.fillText(line.trim(), x, y + (lineCount * lineHeight));
        line = words[n] + ' ';
        lineCount++;
        if (lineCount >= maxLines) break;
      } else {
        line = testLine;
      }
    }
    
    if (lineCount < maxLines) {
      ctx.fillText(line.trim(), x, y + (lineCount * lineHeight));
    }
    
    return y + ((lineCount + 1) * lineHeight);
  };
  
  if (type === 'blog') {
    // Draw blog cover
    const titleY = wrapText(title, 80, 200, 1000, 80, 3);
    
    if (subtitle) {
      ctx.font = 'normal 40px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
      wrapText(subtitle, 80, titleY + 40, 1000, 60, 2);
    }
  } else {
    // Draw book cover
    ctx.textAlign = 'center';
    const titleY = wrapText(title, canvas.width / 2, 200, 700, 90, 4);
    
    if (subtitle) {
      ctx.font = 'normal 30px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
      wrapText(subtitle, canvas.width / 2, titleY + 40, 700, 50, 2);
    }
    ctx.textAlign = 'left';
  }
  
  return canvas;
};

export const downloadCanvas = (canvas: HTMLCanvasElement, filename: string): void => {
  const link = document.createElement('a');
  link.download = `${filename}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
};

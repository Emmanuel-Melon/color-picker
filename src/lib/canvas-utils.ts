export const renderToCanvas = (element: HTMLElement): Promise<HTMLCanvasElement> => {
  return new Promise((resolve) => {
    const canvas = document.createElement('canvas');
    const rect = element.getBoundingClientRect();
    
    // Set canvas size to match element
    canvas.width = rect.width;
    canvas.height = rect.height;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Could not get 2D context');
    
    // Create a data URL from the element's content
    const data = `
      <svg xmlns="http://www.w3.org/2000/svg" width="${rect.width}" height="${rect.height}">
        <foreignObject width="100%" height="100%">
          ${new XMLSerializer().serializeToString(element)}
        </foreignObject>
      </svg>
    `;
    
    const img = new Image();
    const svg = new Blob([data], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(svg);
    
    img.onload = () => {
      ctx.drawImage(img, 0, 0);
      URL.revokeObjectURL(url);
      resolve(canvas);
    };
    
    img.src = url;
  });
};

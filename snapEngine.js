export function computeSnap(snap, screen) {
    const { width, height, x, y } = screen;
  
    switch (snap) {
      case "left_half":
        return { x, y, w: width / 2, h: height };
  
      case "right_half":
        return { x: x + width / 2, y, w: width / 2, h: height };
  
      case "quadrant_tl":
        return { x, y, w: width / 2, h: height / 2 };
  
      case "quadrant_tr":
        return { x: x + width / 2, y, w: width / 2, h: height / 2 };
  
      case "quadrant_bl":
        return { x, y: y + height / 2, w: width / 2, h: height / 2 };
  
      case "quadrant_br":
        return {
          x: x + width / 2,
          y: y + height / 2,
          w: width / 2,
          h: height / 2
        };
  
      default:
        throw new Error("Unknown snap preset");
    }
  }
  
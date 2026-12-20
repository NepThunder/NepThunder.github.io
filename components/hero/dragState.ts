export type DragState = {
  dragging: boolean;
  lastX: number;
  lastY: number;
  rotation: number;
  tilt: number;
  velocity: number;
  lastInteraction: number;
};

export const dragState: DragState = {
  dragging: false,
  lastX: 0,
  lastY: 0,
  rotation: -0.28,
  tilt: 0,
  velocity: 0,
  lastInteraction: 0,
};

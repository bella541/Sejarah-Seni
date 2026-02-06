
export interface ArtStyle {
  id: string;
  name: string;
  country: string;
  period: string;
  description: string;
  imageUrl: string;
}

export interface DrawingTool {
  color: string;
  brushSize: number;
}

export type ViewState = 'home' | 'learn' | 'studio' | 'gallery';

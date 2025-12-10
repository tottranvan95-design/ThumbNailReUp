export interface AnalysisResult {
  transcription: string;
  youtubeTitle: string;
}

export enum AppStatus {
  IDLE = 'IDLE',
  ANALYZING = 'ANALYZING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR',
}

export interface DragState {
  isDragging: boolean;
}
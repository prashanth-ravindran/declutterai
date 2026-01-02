export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}

export interface AnalysisState {
  isAnalyzing: boolean;
  result: string | null;
  error: string | null;
  imagePreviewUrl: string | null;
  imageData: string | null; // base64
  mimeType: string | null;
}

export interface ChatState {
  isOpen: boolean;
  messages: ChatMessage[];
  isLoading: boolean;
}

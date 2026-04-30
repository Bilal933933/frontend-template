// ─── Entities ─────────────────────────────────────────────────────────────────

export interface Level {
  id: string;
  name: string;
  description: string | null;
  order: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

// ─── API Requests ─────────────────────────────────────────────────────────────

export interface CreateLevelRequest {
  name: string;
  description?: string;
  order: number;
}

export interface UpdateLevelRequest {
  name?: string;
  description?: string;
  order?: number;
}

// ─── API Responses ────────────────────────────────────────────────────────────

export interface LevelsResponse {
  data: Level[];
  message: string;
  success: boolean;
}

export interface LevelResponse {
  data: Level;
  message: string;
  success: boolean;
}
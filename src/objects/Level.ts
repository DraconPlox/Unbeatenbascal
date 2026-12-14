// Nivel tal y como lo devuelve `GET /api/{list}/levels` (LevelWithUserCompletionStatus).
// Desde la actualización de la API las tags vienen como UUIDs y la descripción
// ya no aparece en el listado: ambos datos se piden con el detalle del nivel.
export interface Level {
  id: string
  name: string
  position: number | null
  points: number
  status: string
  requires_raw_footage: boolean
  level_id: number
  two_player: boolean
  // UUIDs de las tags en el listado (nombres en respuestas antiguas).
  tags: (string | null)[]
  song: number | null
  edel_enjoyment: number | null
  is_edel_pending: boolean
  gddl_tier: number | null
  nlw_tier: string | null
  nlw_tier_estimate?: string | null
  // Solo se envía cuando la petición va autenticada.
  completed_by_user?: boolean | null
  completed_by_clan?: boolean | null
  // Reserva: el listado ya no lo trae, pero algunas respuestas siguen incluyéndolo.
  description?: string | null
}

// Tag resuelta con su nombre, tal y como la devuelve el detalle de un nivel.
export interface LevelTag {
  id: string
  name: string
}

// Verificación de un nivel: de ahí sale el vídeo de la lista.
export interface LevelVerification {
  id: string
  video_url: string
  hide_video: boolean
}

// Respuesta de `GET /api/{list}/levels/{level_id}`. Solo tipamos los campos
// que usa la vista de detalle.
export interface LevelDetails {
  tags: (LevelTag | string)[]
  description: string | null
  verifications: LevelVerification[]
}

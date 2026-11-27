import type { ID } from '@/types/domain'

export type EditorPanel =
  | { type: 'museum' }
  | { type: 'room'; id: ID }
  | { type: 'newRoom' }
  | { type: 'memory'; id: ID }
  | { type: 'newMemory'; image?: string; imageAlt?: string }

export const EDITOR_FORM_ID = 'editor-form'

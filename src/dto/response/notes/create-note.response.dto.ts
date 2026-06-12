export interface CreateNoteResponseDto {
  id: string;
  title: string;
  description: string;
  pinned: boolean;
  flagged: boolean;
}

import { CreateNoteDto } from '../dto/request/note/create-note.dto';
import { CreateNoteResponseDto } from '../dto/response/notes/create-note.response.dto';
import { DeleteNoteResponseDto } from '../dto/response/notes/delete-note.response.dto';
import { noteRepository } from '../repositories/note.repository';

class NoteService {
  async createNote(dto: CreateNoteDto): Promise<CreateNoteResponseDto> {
    const note = await noteRepository.createNote(dto);
    return note;
  }

  async deleteNote(id: string): Promise<DeleteNoteResponseDto> {
    const note = await noteRepository.deleteNote(id);
    return note;
  }

  async fetchNotes(userId: number, limit: number, cursor: string | null, order: 'asc' | 'desc') {
    const dateCursor = cursor ? new Date(cursor) : null;

    const notes = await noteRepository.findMany(userId, limit, dateCursor, order);

    return notes;
  }
}

export const noteService = new NoteService();

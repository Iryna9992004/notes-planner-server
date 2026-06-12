import { NextFunction, Request, Response } from 'express';
import { CreateNoteDto } from '../dto/request/note/create-note.dto';
import { CreateNoteResponseDto } from '../dto/response/notes/create-note.response.dto';
import { noteService } from '../services/note.service';
import { CustomError } from '../utils/custom-error';
import { ErrorType } from '../utils/error-types';

class NoteController {
  async createNote(req: Request<object, object, CreateNoteDto>, res: Response<CreateNoteResponseDto>, next: NextFunction) {
    try {
      const { title, description, userId } = req.body;
      const note = await noteService.createNote({ title, description, userId });
      return res.status(200).json({ ...note });
    } catch (e) {
      next(e);
    }
  }

  async deleteNote(req: Request, res: Response, next: NextFunction) {
    try {
      const { id: noteId } = req.params;

      if (!noteId || typeof noteId !== 'string') {
        throw new CustomError(ErrorType.ERROR_DELETING_NOTE);
      }

      const note = await noteService.deleteNote(noteId);
      return res.status(200).json({ ...note });
    } catch (e) {
      next(e);
    }
  }

  async getNotesList(req: Request, res: Response, next: NextFunction) {
    try {
      const { limit, cursor, order } = req.query;
      const user = req.user;

      if (!limit || !cursor || !order) {
        return res.status(200).json([]);
      }

      const sortOrder = order === 'asc' || order === 'desc' ? order : 'asc';

      const notes = await noteService.fetchNotes(Number(user?.id), Number(limit), String(cursor), sortOrder);

      return res.status(200).json([...notes]);
    } catch (e) {
      next(e);
    }
  }
}

export const notesController = new NoteController();

import { LessThan, MoreThan } from 'typeorm';
import { AppDataSource } from '../db/data-source';
import { Note } from '../db/entities/Note';
import { CreateNoteDto } from '../dto/request/note/create-note.dto';

class NoteRepository {
  noteRepo = AppDataSource.getRepository(Note);

  async createNote(dto: CreateNoteDto) {
    const note = await this.noteRepo.create({
      title: dto.title,
      description: dto.description,
      user: {
        id: dto.userId,
      },
    });
    return this.noteRepo.save(note);
  }

  async deleteNote(id: string) {
    await this.noteRepo.delete({ id });
    return { id };
  }

  async findMany(userId: number, limit: number, cursor: Date | null, order: 'asc' | 'desc') {
    if (!cursor) {
      const notes = await this.noteRepo.find({
        where: {
          user: {
            id: userId,
          },
        },
        take: limit,
      });
      return notes;
    }

    const notes = await this.noteRepo.find({
      where: {
        user: {
          id: userId,
        },
        created_at: order === 'asc' ? MoreThan(cursor) : LessThan(cursor),
      },
      take: limit,
    });
    return notes;
  }
}

export const noteRepository = new NoteRepository();

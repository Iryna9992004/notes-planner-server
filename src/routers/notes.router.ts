import { Router } from 'express';
import { authCheckHandler } from '../middleware/auth.middleware';
import { notesController } from '../controllers/notes.controller';
import { body } from 'express-validator';

const notesRouter = Router();

notesRouter.post(
  '/create',
  authCheckHandler,
  body('title').isLength({ min: 2, max: 50 }).withMessage('The note length should be in between of 2 and 50 characters'),
  body('description').isLength({ min: 2, max: 2000 }).withMessage('The length of description should be in between of 2 and 2000 characters'),
  notesController.createNote,
);
notesRouter.delete('/delete/:id', authCheckHandler, notesController.deleteNote);
notesRouter.get('/fetch', authCheckHandler, notesController.getNotesList);

export default notesRouter;

import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Note } from './note.entity';

@Injectable()
export class NotesService {
  constructor(
    @InjectRepository(Note)
    private notesRepository: Repository<Note>,
  ) {}

  create(data: Partial<Note>) {
    const note = this.notesRepository.create(data);
    return this.notesRepository.save(note);
  }

  findAllActive() {
    return this.notesRepository.find({ where: { archived: false } });
  }

  findAllArchived() {
    return this.notesRepository.find({ where: { archived: true } });
  }

  async update(id: number, data: Partial<Note>) {
    const note = await this.notesRepository.findOne({ where: { id } });
    if (!note) throw new NotFoundException('Note not found');

    Object.assign(note, data);
    return this.notesRepository.save(note);
  }

  remove(id: number) {
    return this.notesRepository.delete(id);
  }

  async archive(id: number) {
    const note = await this.notesRepository.findOne({ where: { id } });
    if (!note) throw new NotFoundException('Note not found');

    note.archived = true;
    return this.notesRepository.save(note);
  }

  async unarchive(id: number) {
    const note = await this.notesRepository.findOne({ where: { id } });
    if (!note) throw new NotFoundException('Note not found');

    note.archived = false;
    return this.notesRepository.save(note);
  }
}

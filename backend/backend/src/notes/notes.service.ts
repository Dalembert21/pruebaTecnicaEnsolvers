import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Note } from './note.entity';
import { Tag } from './tag.entity';

@Injectable()
export class NotesService {
  constructor(
    @InjectRepository(Note)
    private notesRepository: Repository<Note>,

    @InjectRepository(Tag)
    private tagsRepository: Repository<Tag>, 
  ) {}

 
  private async preloadTagsByName(tags: { name: string }[]): Promise<Tag[]> {
    const result: Tag[] = [];

    for (const t of tags) {
      let tag = await this.tagsRepository.findOne({ where: { name: t.name } });
      if (!tag) {
        tag = this.tagsRepository.create({ name: t.name });
        await this.tagsRepository.save(tag);
      }
      result.push(tag);
    }

    return result;
  }


  async create(data: Partial<Note>) {
    const note = this.notesRepository.create({ ...data, archived: false });

    if (data.tags) {
      note.tags = await this.preloadTagsByName(data.tags);
    }

    return this.notesRepository.save(note);
  }


  findAll() {
    return this.notesRepository.find({ relations: ['tags'] });
  }


  findAllActive() {
    return this.notesRepository.find({
      where: { archived: false },
      relations: ['tags'],
    });
  }


  findAllArchived() {
    return this.notesRepository.find({
      where: { archived: true },
      relations: ['tags'],
    });
  }


  async findOne(id: number) {
    const note = await this.notesRepository.findOne({
      where: { id },
      relations: ['tags'],
    });

    if (!note) throw new NotFoundException('Note not found');

    return note;
  }


  async update(id: number, data: Partial<Note>) {
    const note = await this.notesRepository.findOne({
      where: { id },
      relations: ['tags'],
    });

    if (!note) throw new NotFoundException('Note not found');

 
    note.title = data.title ?? note.title;
    note.content = data.content ?? note.content;
    if (data.archived !== undefined) note.archived = data.archived;

  
    if (data.tags) {
      note.tags = await this.preloadTagsByName(data.tags);
    }

    return this.notesRepository.save(note);
  }


  remove(id: number) {
    return this.notesRepository.delete(id);
  }

 
  async archive(id: number) {
    const note = await this.notesRepository.findOne({
      where: { id },
      relations: ['tags'],
    });

    if (!note) throw new NotFoundException('Note not found');

    note.archived = true;
    return this.notesRepository.save(note);
  }

 
  async unarchive(id: number) {
    const note = await this.notesRepository.findOne({
      where: { id },
      relations: ['tags'],
    });

    if (!note) throw new NotFoundException('Note not found');

    note.archived = false;
    return this.notesRepository.save(note);
  }

  
  async findByTag(tagName: string) {
    return this.notesRepository
      .createQueryBuilder('note')
      .leftJoinAndSelect('note.tags', 'tag')
      .where('tag.name = :name', { name: tagName })
      .getMany();
  }
}

import { Controller, Get, Post, Body, Param, Put, Delete } from '@nestjs/common';
import { NotesService } from './notes.service';
import { Note } from './note.entity';

@Controller('notes')
export class NotesController {
  constructor(private notesService: NotesService) {}

  @Post()
  create(@Body() data: Partial<Note>) {
    return this.notesService.create(data);
  }

  @Get('active')
  findActive() {
    return this.notesService.findAllActive();
  }

  @Get('archived')
  findArchived() {
    return this.notesService.findAllArchived();
  }

  @Put(':id')
  update(@Param('id') id: number, @Body() data: Partial<Note>) {
    return this.notesService.update(id, data);
  }

  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.notesService.remove(id);
  }

  @Post(':id/archive')
  archive(@Param('id') id: number) {
    return this.notesService.archive(id);
  }

  @Post(':id/unarchive')
  unarchive(@Param('id') id: number) {
    return this.notesService.unarchive(id);
  }
}

import { Controller, Get, Post, Body, Param, Put, Delete, UseGuards } from '@nestjs/common';
import { NotesService } from './notes.service';
import { Note } from './note.entity';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('notes')
@UseGuards(JwtAuthGuard)
export class NotesController {
  constructor(private notesService: NotesService) {}

  @Post()
  create(@Body() data: Partial<Note>) {
    return this.notesService.create(data);
  }

  @Get()
  findAll() {
    return this.notesService.findAll();
  }

  @Get('active')
  findActive() {
    return this.notesService.findAllActive();
  }

  @Get('archived')
  findArchived() {
    return this.notesService.findAllArchived();
  }

  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.notesService.findOne(id);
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

  @Get('tag/:name')
  findByTag(@Param('name') name: string) {
    return this.notesService.findByTag(name);
  }
}

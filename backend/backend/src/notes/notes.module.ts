import { Module } from '@nestjs/common';
import { NotesService } from './notes.service';
import { NotesController } from './notes.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Note } from './note.entity';
import { Tag } from './tag.entity';

@Module({
   imports: [TypeOrmModule.forFeature([Note, Tag])],
  providers: [NotesService],
  controllers: [NotesController]
})
export class NotesModule {}

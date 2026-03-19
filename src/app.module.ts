import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProgramaModule } from './programa/programa.module';

@Module({
  imports: [ProgramaModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

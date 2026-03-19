import { Body, Controller, Delete, Get, Param, Post, Put, UseFilters, UseInterceptors, UsePipes } from '@nestjs/common';
import { ProgramaService } from './programa.service';
import { CriarPrograma } from './dto/criarPrograma';
import { EditarPrograma } from './dto/editarPrograma';
import { ProgramaPipe } from './programa.pipe';
import { ProgramaFilter } from './programa.filter';
import { ProgramaInterceptor } from './programa.interceptor';

@Controller('programas')
export class ProgramaController {
  constructor(private readonly programaService: ProgramaService) {}

  @Get('todos')
  @UseInterceptors(ProgramaInterceptor)
  obterTodos(): any {
    return this.programaService.obterTodosProgramas();
  }

  @Get(':id')
  @UseInterceptors(ProgramaInterceptor)
  obterPorId(@Param('id') id: string): any {
    return this.programaService.obterPorIdPrograma(+id);
  }

  @Post()
  @UsePipes(ProgramaPipe)
  @UseFilters(ProgramaFilter)
  criarPrograma(@Body() dados: CriarPrograma) {
    return this.programaService.criarNovoPrograma(dados);
  }

  @Put(':id')
  @UseInterceptors(ProgramaInterceptor)
  atualizarPrograma(
    @Param('id') id: string,
    @Body() dados: EditarPrograma,
  ): any {
    return this.programaService.editarPrograma(+id, dados);
  }

  @Delete(':id')
  deletarPrograma(@Param('id') id: string): any {
    return this.programaService.excluirPrograma(+id);
  }
}

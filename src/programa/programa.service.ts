import { Injectable } from '@nestjs/common';
import { CriarPrograma } from './dto/criarPrograma';
import { EditarPrograma } from './dto/editarPrograma';

@Injectable()
export class ProgramaService {
  private programas = [
    {
      id: 1,
      nome: 'PhotoMaster',
      site: 'www.photomaster.com',
      categoria: 'Edição de Imagens',
      gratuito: false,
      comentarios: 'Ferramenta poderosa para fotógrafos iniciantes.',
    },
    {
      id: 2,
      nome: 'CodeLite',
      site: 'www.codelite.dev',
      categoria: 'IDE / Programação',
      gratuito: true,
      comentarios: 'Leve e rápido, ótimo para projetos pequenos.',
    },
    {
      id: 3,
      nome: 'MusicFlow',
      site: 'www.musicflow.io',
      categoria: 'Streaming de Música',
      gratuito: true,
      comentarios: 'Interface simples, mas catálogo limitado.',
    },
    {
      id: 4,
      nome: 'TaskHero',
      site: 'www.taskhero.app',
      categoria: 'Produtividade',
      gratuito: false,
      comentarios: 'Excelente para organizar tarefas em equipe.',
    },
    {
      id: 5,
      nome: 'EduLearn',
      site: 'www.edulearn.org',
      categoria: 'Educação Online',
      gratuito: true,
      comentarios: 'Cursos gratuitos com certificados digitais.',
    },
  ];
  private contadorId: number = 5;

  obterTodosProgramas() {
    return this.programas;
  }

  obterPorIdPrograma(id: number) {
    if (this.idExiste(id)) {
      return this.programas.find((item) => item.id === id);
    }

    return {
      mensagem: 'Valor não existe',
    };
  }

  criarNovoPrograma(valor: CriarPrograma) {
    const novoPrograma = { id: this.contadorId + 1, ...valor, idUsuario: 0 };
    this.contadorId = this.contadorId + 1
    this.programas.push(novoPrograma);

    return novoPrograma;
  }

  editarPrograma(id: number, valor: EditarPrograma) {
    if (this.idExiste(id)) {
      const indice = this.programas.findIndex((p) => p.id === id);

      const valorAtual = this.programas[indice];
      const valorNovo = valor;
      const valorEditado = { ...valorAtual, ...valorNovo };
      this.programas[indice] = valorEditado;

      return valorEditado;
    }

    return {
      mensagem: 'Valor não existe',
    };
  }

  excluirPrograma(id: number) {
    if (this.idExiste(id)) {
      this.programas = this.programas.filter((items) => items.id !== id);

      return this.programas;
    }

    return {
      mensagem: 'Valor não existe',
    };
  }

  private idExiste(id: number) {
    return this.programas.some((items) => items.id === id);
  }
}

import { IsBoolean, IsNotEmpty, IsOptional, IsString } from "class-validator";

export class CriarPrograma {

  @IsString({ message: 'nome' })
  @IsNotEmpty({ message: 'nome' })
  nome: string;

  @IsString({ message: 'site' })
  @IsNotEmpty({ message: 'site' })
  site: string;

  @IsString({ message: 'descriçao' })
  @IsNotEmpty({ message: 'descrição' })
  descricao: string;

  @IsString({ message: 'categoria' })
  @IsNotEmpty({ message: 'categoria' })
  categoria: string;

  @IsBoolean({ message: 'gratuito' })
  gratuito: boolean;

  @IsString({ message: 'comentario' })
  @IsNotEmpty({ message: 'comentario' })
  @IsOptional()
  comentarios: string;
}
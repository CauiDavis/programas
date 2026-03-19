import { IsBoolean, IsNotEmpty, IsOptional, IsString } from "class-validator";

export class EditarPrograma {
  @IsString({ message: 'nome' })
  @IsNotEmpty({ message: 'nome' })
  @IsOptional()
  nome: string;

  @IsString({ message: 'site' })
  @IsNotEmpty({ message: 'site' })
  @IsOptional()
  site: string;

  @IsString({ message: 'descriçao' })
  @IsNotEmpty({ message: 'descrição' })
  @IsOptional()
  descricao: string;

  @IsString({ message: 'categoria' })
  @IsNotEmpty({ message: 'categoria' })
  @IsOptional()
  categoria: string;

  @IsBoolean({ message: 'gratuito' })
  @IsOptional()
  gratuito: boolean;

  @IsString({ message: 'comentario' })
  @IsNotEmpty({ message: 'comentario' })
  @IsOptional()
  comentarios: string;
}
import { ArgumentsHost, BadRequestException, Catch, ExceptionFilter } from '@nestjs/common';

@Catch(BadRequestException)
export class ProgramaFilter<T> implements ExceptionFilter {
  catch(exception: any, host: ArgumentsHost) {
    const mensagem = `Programa inválido. Propriedades faltando ou incorretas: ${exception.response.message}`;
    const resposta = host.switchToHttp().getResponse();
    return resposta.status(400).json({
      mensagem,
    });
  }
}
 
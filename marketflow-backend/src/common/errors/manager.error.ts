import { HttpException, HttpStatus } from '@nestjs/common';

export class ManagerError extends Error {
  constructor({
    type,
    message,
  }: {
    type: keyof typeof HttpStatus;
    message: string;
  }) {
    super(`${type} :: ${message}`);
  }

  static createSignatureError(message: string) {
    const parts = message.split(' :: ');
    
    if (parts.length > 1) {
      const name = parts[0];
      const description = parts[1];

      throw new HttpException(
        {
          error: name,
          statusCode: HttpStatus[name],
          message: description,
        },
        HttpStatus[name],
        {
          cause: new Error(message),
        },
      );
    }

    // fallback for raw error messages (like from JWT or TypeORM)
    throw new HttpException(
      {
        error: 'INTERNAL_SERVER_ERROR',
        statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
        message: message,
      },
      HttpStatus.INTERNAL_SERVER_ERROR
    );
  }
}

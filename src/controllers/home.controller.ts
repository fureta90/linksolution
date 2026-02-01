import { Controller, Get, Res } from '@nestjs/common';
import { ApiExcludeController } from '@nestjs/swagger';
import { Response } from 'express';
import { join } from 'path';
import { Public } from '../decorators/public.decorator';

@ApiExcludeController()
@Controller()
export class HomeController {
  @Get()
  @Public()
  serveHome(@Res() res: Response) {
    res.sendFile(join(__dirname, 'public', 'index.html'));
  }
}

import { Controller, Get, Query } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('add')
  add(@Query('a') a: string, @Query('b') b: string) {
    const numA = Number(a);
    const numB = Number(b);
    return { a: numA, b: numB, result: numA + numB };
  }
}

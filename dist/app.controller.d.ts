import { AppService } from './app.service';
export declare class AppController {
    private readonly appService;
    constructor(appService: AppService);
    getHello(): string;
    add(a: string, b: string): {
        a: number;
        b: number;
        result: number;
    };
}

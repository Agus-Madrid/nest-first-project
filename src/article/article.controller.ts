import { Controller, Get } from '@nestjs/common';
import { ArticleEntity } from './article.entity';
import { ArticleService } from './article.service';

@Controller('article')
export class ArticleController {

    constructor(private readonly articleService: ArticleService){}

    @Get()
    findAll(): Promise<ArticleEntity[]> {
        return this.articleService.findAll();
    }
}

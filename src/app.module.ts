import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ArticleModule } from './article/article.module';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [ArticleModule,
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: 'password',
      database: 'mi_base',
      entities: [], //entidades que tenemos en el sistema.
      synchronize: true //el synchronize de toda la vida, hay que tener cuidado
      // porque dejar esto para prod es un clavo
    })
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

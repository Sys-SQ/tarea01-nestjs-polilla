import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ColegiosModule } from './colegios/colegios.module';
import { EstudiantesModule } from './estudiantes/estudiantes.module';

@Module({
  imports: [

    ConfigModule.forRoot({ isGlobal: true }),

    TypeOrmModule.forRoot({
      type: "mysql",
      host: "localhost",
      port: 3306,
      username: "root",
      password: "saravia",
      database: "tarea_01",
      autoLoadEntities: true,
      synchronize: true
    }),

    ColegiosModule,

    EstudiantesModule,

  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }

// src/app.module.ts
import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MongooseModule } from '@nestjs/mongoose';
import { EventEmitterModule } from '@nestjs/event-emitter';
import { ScheduleModule } from '@nestjs/schedule';
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { ExamsModule } from './modules/exams/exams.module';

@Module({
  imports: [
    // Config global — disponible en todos los módulos sin necesidad de importar
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),

    // PostgreSQL con TypeORM
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'postgres',
        host: config.get<string>('DB_HOST'),
        port: config.get<number>('DB_PORT'),
        database: config.get<string>('DB_NAME'),
        username: config.get<string>('DB_USER'),
        password: config.get<string>('DB_PASSWORD'),
        // Auto-detecta entidades por convención de nombre *.orm-entity.ts/.js
        entities: [__dirname + '/**/*.orm-entity{.ts,.js}'],
        // ADVERTENCIA: synchronize:true es solo para desarrollo.
        // En producción debe ser false y usar migraciones (typeorm migration:run).
        synchronize: config.get<string>('NODE_ENV') !== 'production',
        logging: config.get<string>('NODE_ENV') === 'development',
      }),
    }),

    // MongoDB con Mongoose
    MongooseModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        uri: config.get<string>('MONGODB_URI'),
      }),
    }),

    // Eventos de dominio
    EventEmitterModule.forRoot(),

    // Tareas programadas (cron jobs)
    ScheduleModule.forRoot(),

    // Módulos de features
    AuthModule,
    UsersModule,
    ExamsModule,
    // Próximos módulos: PatientsModule, DiagnosesModule, AlertsModule, etc.
  ],
})
export class AppModule {}

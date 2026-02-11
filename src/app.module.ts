import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { LoggerModule } from "nestjs-pino";

@Module({
	imports: [
		ConfigModule.forRoot({
			isGlobal: true,
			envFilePath: ".env",
		}),
		LoggerModule.forRoot({
			pinoHttp: {
				transport:
					process.env.NODE_ENV === "development"
						? {
								target: "pino-pretty",
								options: {
									colorize: true,
									singleLine: true,
									translateTime: "SYS:yyyy-mm-dd HH:MM:ss",
								},
							}
						: undefined,
				level: process.env.NODE_ENV === "development" ? "debug" : "info",
			},
		}),
	],
	controllers: [],
	providers: [],
})
export class AppModule {}

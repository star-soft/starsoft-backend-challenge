import { ValidationPipe } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";
import { Logger } from "nestjs-pino";
import { AppModule } from "./app.module";

async function bootstrap(): Promise<void> {
	const app = await NestFactory.create(AppModule, {
		bufferLogs: true,
	});

	app.useLogger(app.get(Logger));

	app.enableCors({ origin: "*" });

	app.useGlobalPipes(
		new ValidationPipe({
			whitelist: true,
			forbidNonWhitelisted: true,
			transform: true,
		})
	);

	const swaggerConfig = new DocumentBuilder()
		.setTitle("Cinema API")
		.setDescription("API para sistema de venda de ingressos de cinema com controle de concorrência")
		.setVersion(process.env.npm_package_version ?? "0.0.0")
		.build();

	const document = SwaggerModule.createDocument(app, swaggerConfig);
	SwaggerModule.setup("api-docs", app, document, {
		customSiteTitle: "Cinema API Documentation",
		swaggerOptions: {
			deepLinking: true,
			filter: true,
			tagsSorter: "alpha",
			syntaxHighlight: { activated: true, theme: "arta" },
			tryItOutEnabled: true,
			requestSnippetsEnabled: true,
			displayRequestDuration: true,
			docExpansion: "none",
		},
	});

	await app.listen(process.env.PORT ?? 3000);
}
bootstrap();

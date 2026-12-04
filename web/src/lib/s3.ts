import { S3Client } from "@aws-sdk/client-s3";

// Criado sob demanda: `next build` importa as rotas para coletar dados das
// páginas, e instanciar o S3Client na importação quebra o build quando as
// variáveis da AWS não existem no ambiente de build.
let client: S3Client | undefined;

export function getS3() {
  if (!client) {
    const region = process.env.AWS_REGION;
    if (!region) {
      throw new Error("AWS_REGION não configurada: defina as variáveis AWS_* para usar o S3.");
    }
    client = new S3Client({
      region,
      credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID!,
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!,
      },
    });
  }
  return client;
}

export const S3_BUCKET = process.env.AWS_S3_BUCKET!;

export function publicUrlForKey(key: string) {
  return `https://${S3_BUCKET}.s3.${process.env.AWS_REGION}.amazonaws.com/${key}`;
}

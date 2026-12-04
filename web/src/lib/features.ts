import { NextResponse } from "next/server";
import { toErrorMessage } from "@/utils/api/toErrorMessage";

const hasEnv = (...names: string[]) => names.every((name) => !!process.env[name]);

/**
 * Features que ainda não estão em produção (TODO): ficam desligadas até as
 * chaves correspondentes existirem no ambiente, e ligam sozinhas depois disso.
 * Só leia isto no servidor; no cliente, use `useFeatures()`.
 */
const storage = hasEnv("AWS_REGION", "AWS_ACCESS_KEY_ID", "AWS_SECRET_ACCESS_KEY", "AWS_S3_BUCKET");
const assistant = hasEnv("ANTHROPIC_API_KEY", "VOYAGE_API_KEY");

export const features = {
  /** Upload de imagens para o S3 (capa de blog). */
  storage,
  /** Chat do assistente (RAG com Anthropic + Voyage). */
  assistant,
  /** Base de documentos do assistente: upload no S3 + extração e embeddings. */
  documents: storage && assistant,
};

export type Features = typeof features;

/** Resposta 503 padrão para rotas de uma feature ainda não disponível. */
export function featureUnavailable(label: string) {
  return NextResponse.json(
    toErrorMessage(`${label} ainda está em desenvolvimento. Em breve!`),
    { status: 503 }
  );
}

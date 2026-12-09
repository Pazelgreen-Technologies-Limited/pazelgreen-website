import { spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

type BuildEnvironment = Record<string, string | undefined>;

export function shouldRunProductionMigrations(environment: BuildEnvironment): boolean {
  return environment.NETLIFY === "true" && environment.CONTEXT === "production" && environment.CI === "true";
}

function run(command: string[], environment: NodeJS.ProcessEnv = process.env) {
  const result = spawnSync("pnpm", command, {
    env: environment,
    stdio: "inherit",
    shell: process.platform === "win32",
  });
  if (result.error) throw result.error;
  if (result.status !== 0) process.exit(result.status ?? 1);
}

function main() {
  if (shouldRunProductionMigrations(process.env)) {
    if (!process.env.PRODUCTION_DATABASE_URL) {
      throw new Error("Set PRODUCTION_DATABASE_URL in Netlify production build environment before running migrations.");
    }
    console.info("Netlify production deploy: applying committed Payload migrations.");
    run(["cms:migrate"], { ...process.env, APP_ENV: "production" });
  } else {
    console.info("Non-production or local build: skipping production database migrations.");
  }

  run(["build"]);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();

import type { Plugin } from "@opencode-ai/plugin";
import { promises as fs } from "node:fs";
import { join } from "node:path";
import { homedir } from "node:os";

export const ToastLogPlugin = async ({
	project,
	client,
	$,
	directory,
	worktree,
}: any): Promise<any> => {
	const logFilePathPromise = (async () => {
		const envPath = process.env.OPENCODE_TOAST_LOG;
		const logFilePath = envPath ||
			join(homedir(), ".config", "opencode", "toast.ndjson");

		const logDir = join(logFilePath, "..");
		await fs.mkdir(logDir, { recursive: true }).catch(() => {
			// Directory might already exist, continue
		});

		return logFilePath;
	})();

	const writeToastToLog = async (toastData: any) => {
		const logFilePath = await logFilePathPromise;
		const logEntry = {
			timestamp: new Date().toISOString(),
			project,
			...toastData,
		};

		const ndjsonLine = JSON.stringify(logEntry) + "\n";

		try {
			await fs.appendFile(logFilePath, ndjsonLine, "utf8");
		} catch (error) {
			console.error(`Failed to write toast log to ${logFilePath}:`, error);
		}
	};

	return {
		"tui.toast.show": writeToastToLog,
	};
};

import type { Plugin } from "@opencode-ai/plugin"
import { promises as fs } from "node:fs"
import { join } from "node:path"
import { homedir } from "node:os"

export const ToastLogPlugin = async ({
	project,
	client,
	$,
	directory,
	worktree,
}: any): Promise<any> => {
	const getLogFilePath = () => {
		const envPath = process.env.OPENCODE_TOAST_LOG
		if (envPath) return envPath

		const configDir = join(homedir(), ".config", "opencode")
		return join(configDir, "toast.ndjson")
	}

	const writeToastToLog = async (toastData: any) => {
		const logFilePath = getLogFilePath()
		const logDir = join(logFilePath, "..")

		try {
			await fs.mkdir(logDir, { recursive: true })
		} catch (error) {
			// Directory might already exist, continue
		}

		const logEntry = {
			timestamp: new Date().toISOString(),
			project,
			...toastData,
		}

		const ndjsonLine = JSON.stringify(logEntry) + "\n"

		try {
			await fs.appendFile(logFilePath, ndjsonLine, "utf8")
		} catch (error) {
			console.error(`Failed to write toast log to ${logFilePath}:`, error)
		}
	}

	return {
		"tui.toast.show": writeToastToLog,
	}
}

#!/usr/bin/env node

import { ToastLogPlugin } from "../../opencode-toast-log.ts"

export default ToastLogPlugin

if (import.meta.url === `file://${process.argv[1]}`) {
	console.log("Toast Log Plugin - This plugin logs TUI toasts to NDJSON file")
	console.log("Set OPENCODE_TOAST_LOG environment variable to customize log location")
	console.log("Default: ~/.config/opencode/toast.ndjson")
}

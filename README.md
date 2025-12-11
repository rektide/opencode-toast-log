# opencode-toast-log

> Create a log of all toasts that appear in OpenCode.

In case you miss it, have a file log of toasts that appear.

File is newline-delimited JSON of the `tui.toast.show` plugin events. It will be written to $OPENCODE_TOAST_LOG file, defaulting to ~/.config/opencode/toast.ndjson.

## Installation

```bash
pnpm install-plugin
# or
npm run install-plugin
```

## Usage

Once installed, the plugin will automatically:

1. Load when OpenCode starts
2. Create the log directory if it doesn't exist
3. Log all TUI toasts to the configured NDJSON file

Restart OpenCode after installation for the plugin to take effect.

## Configuration

### Custom Log Location

Set the `OPENCODE_TOAST_LOG` environment variable to customize where logs are written:

```bash
export OPENCODE_TOAST_LOG="/path/to/your/log.ndjson"
```

### Log Format

Each log entry includes:

- `timestamp`: ISO timestamp of when the toast appeared
- `project`: Current project information from OpenCode
- Toast data from the `tui.toast.show` event

Example log entry:

```json
{
	"timestamp": "2025-12-11T19:45:00.000Z",
	"project": { "name": "my-project", "path": "/path/to/project" },
	"message": "Task completed",
	"type": "success"
}
```

## Note

- This is an independent community project and is not officially affiliated with or endorsed by the OpenCode authors.
- This project was perhaps chiefly an excuse to build a small functional template for an opencode plugin; it's value is perhaps dubious, but also, this could perhaps be useful.

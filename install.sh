#!/bin/bash

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PLUGIN_SOURCE="$SCRIPT_DIR/.opencode/plugin/toast-log.js"
PLUGIN_DEST_DIR="$HOME/.config/opencode/plugin"
PLUGIN_DEST="$PLUGIN_DEST_DIR/toast-log.js"

mkdir -p "$PLUGIN_DEST_DIR"
ln -sf "$PLUGIN_SOURCE" "$PLUGIN_DEST"
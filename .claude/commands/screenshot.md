Take app screenshots using the iOS Simulator via Tether MCP tools. The user will describe what screenshots they need.

## Instructions

1. Use `mcp__tether__doctor` to verify the simulator is available
2. Use `mcp__tether__launch_app` to open the app (bundle ID: `works.lucidsoft.mori`)
3. Use `mcp__tether__screenshot` to capture the current screen state and view it
4. Navigate the app using Tether tools (`tap`, `type_text`, `swipe`, `press_button`) to reach the desired screens
5. Take screenshots at each requested state
6. Save screenshots to `landing-page/public/screenshots/` or wherever the user specifies

## Available Tether tools

- `mcp__tether__screenshot` — capture current screen
- `mcp__tether__tap` — tap at coordinates
- `mcp__tether__type_text` — type text into focused field
- `mcp__tether__swipe` — swipe gesture
- `mcp__tether__press_button` — press hardware buttons (home, lock, etc.)
- `mcp__tether__elements` — list UI elements on screen
- `mcp__tether__source` — get view hierarchy
- `mcp__tether__window_size` — get screen dimensions
- `mcp__tether__launch_app` — launch app by bundle ID
- `mcp__tether__terminate_app` — kill an app
- `mcp__tether__toggle_dnd` — toggle Do Not Disturb (clean status bar)

## Tips

- Toggle DnD ON before taking screenshots for a clean status bar
- Use `elements` to find tap targets if you're unsure of coordinates
- Take a screenshot first to see the current state before interacting
- For the grid screen, you'll need to enter a birth date first on the setup screen

The user's request: $ARGUMENTS

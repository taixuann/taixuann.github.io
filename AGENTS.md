# Repository Guidelines (`taixuann.github.io`)

## Writing and Prose Rules

- **No em-dashes (`—`):** Never use em-dashes anywhere in site copy, `_config.yml`, `_data/`, `_includes/`, or `entries/`. Use periods, commas, colons, or parentheses instead.
- **No middle dots (`·`):** Never use middle dots / interpuncts (`·`) anywhere in copy, templates, YAML data, or CSS `content:`. Use commas, spaces/flexbox gaps, or parentheses instead.
- **Audit with `/academic-humanizer`:** Before committing or deploying any new or edited prose (Home, About, Writing, or Experience), audit the text with `/academic-humanizer`. Keep sentences direct and concrete, match claims to measured evidence, avoid AI stock vocabulary, and preserve the author's straightforward voice.
- **Role & identity:** Use `Materials Science Researcher` (or `Materials science graduate from USTH`), never `Physical Electronics Researcher`.
- **Appearance & typography config:** All font families, heading scales, link underline tokens, light/dark colors, and layout widths live in `_data/appearance.yml` (emitted via `_includes/site-assets.html`). Edit `_data/appearance.yml` instead of hardcoding new font sizes or colors in templates.
- **Site validation:** Always run `ruby scripts/validate_site.rb` before committing.
- **No hardcoded sizes:** Never write a literal `font-size: Npx` in `css/`. Use the tokens emitted from `_data/appearance.yml` (`--text-meta`, `--text-ui`, `--text-sm`, `--text-md`, `--text-base`, `--text-lead`, `--text-intro`, `--h1-size` to `--h4-size`). Add a new token to `_data/appearance.yml` and `_includes/site-assets.html` instead.

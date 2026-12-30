# Changelog

## 0.7.3

- New side panel: the note's cover first, with every built-in cover one click away, then fade, height, fonts and page width. Settings you change once are folded below.
- Fade is one slider; all the way down turns it off.
- Web Clipper templates for 19 kinds of page, including blogs, Instagram, YouTube, AI chats and papers. Open "Set up templates" in the panel.
- Chats saved with the Web Clipper are laid out as a conversation.
- Saved articles keep their own heading sizes.
- Page width changes glide in reading view.
- Built-in covers no longer fade in from blank when you change the page width.
- The bar under a table no longer says "3 selected" after you set a property.
- Turning the plugin off now removes its banners and the space they took up straight away, without a restart.

## 0.7.2

- **Clipped pages look right.** Notes saved with the Web Clipper profiles (YouTube, Instagram, X, Reddit, LinkedIn, GitHub, papers) get tidy media, small section labels and clean timestamps. Add `cssclasses: clip, clip-youtube` (or `clip-instagram`, `clip-x`, `clip-reddit`, `clip-linkedin`, `clip-github`, `clip-paper`, `clip-chat`) to a note to use it.
- **More AI chats are recognised.** Turns headed "You", "Gemini", "Grok", "Copilot" or "Perplexity" are styled like ChatGPT and Claude chats.

## 0.7.1

- **Renamed to Better UI.** The plugin id is unchanged, so installs update normally.
- **No more blinking.** Changing banner height, fade, dimming or corners now updates the banner in place. A new cover loads in the background and fades in over the old one, so the banner never goes blank.

## 0.7.0

### Banners and type
- **Fade height** slider (10–100%) for the bottom fade, in the dashboard and Settings.
- **12 built-in photo covers** (6 nature, 6 abstract), grouped in the cover picker. Bundled offline as WebP.
- New content fonts: Outfit, Georgia, Plus Jakarta Sans, Sora, Manrope, Urbanist, Lexend.
- Notion-style **page width**: narrow, wide or full, per note or as the default.
- Chat exports: styled turns, collapsible tool output, folded thinking blocks.

### Embedded Bases tables (new)
- **View tabs** above an embedded base (Today, Overdue, Board…) so you can switch views in place.
- **Show more** button under tables that scroll, 360px at a time.
- **Bulk select**: checkboxes on rows, then move, set a property, or delete (to trash) many notes at once.
- **Filter toggle**: the sort/filter/search toolbar is hidden by default; one click shows it.
- Table and kanban height caps so long lists don't take over the page.
- Controls sit in one quiet row at the top right of each table.
- **Quick-new buttons**: a `cb-new` code block draws buttons (task, note, project, goal, agent, video, idea) that create a note from your `Templates/` folder.

### Fixes
- Removed the duplicate buttons that appeared after reloading the plugin.
- Chat export and table tweaks each have a setting, on by default.

<!-- UncleTMedia:BEGIN -->
> [!IMPORTANT]
> This project is connected to [UncleTMedia](https://UncleTMedia.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on UncleTMedia's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to UncleTMedia and show up in
> the editor, so keep the branch in a working state.

## What UncleTMedia manages

Rules outside this block are the project's own. Change the pieces below in
UncleTMedia, not by hand. With the [UncleTMedia MCP](https://mcp.UncleTMedia.dev)
connected, `send_message` asks UncleTMedia to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask UncleTMedia to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on UncleTMedia's gateway, and keep
  `UncleTMedia_API_KEY` out of browser code.
- **Connectors.** UncleTMedia provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `UncleTMedia_API_KEY`. When UncleTMedia does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** UncleTMedia manages them. Do not put secret values in the repo.
<!-- UncleTMedia:END -->

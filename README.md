# HTML Browser Links

Cmd-click a local `.html` or `.htm` file link in a Herdr terminal to open it in a Terminal Browser pane beside that terminal. Terminal Browser renders the saved file, including its scripts.

Install [Terminal Browser](https://github.com/zenbu-labs/terminal-browser#installation) on the desktop, then install this repository with [herdr-pkg](https://github.com/manastalukdar/herdr-pkg). In the layout's root `link_handlers` array, put `html-browser-links` before any handler that opens arbitrary files.

```json
"link_handlers": ["html-browser-links", "editor-links"]
```

The mod accepts local file links resolved by Herdr. Use `./report.html` or an absolute path if a bare filename is not recognized.

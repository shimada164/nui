# NUI Personal Training Website

Source code for the "NUI Personal Training" dispatch personal training service website.
Built using HTML and Tailwind CSS.

## Prerequisites

To build this project (generate CSS), you need the following environment:

* **Node.js**: v18.0.0 or higher (v20 series recommended)
    * Required for building Tailwind CSS.
    * Verification: Run `node -v` in your terminal.

## Setup

Navigate to the project folder and run the following command to install dependencies:

```bash
npm install
```

This installs tools like `tailwindcss` listed in `package.json` into the `node_modules` folder.

## Development

To edit and generate CSS, run the following command:

```bash
npm run build
```

### Command Behavior

* Running this command starts **Watch Mode**.
* Whenever you edit and save `input.css` or any HTML file (`*.html`), `style.css` is automatically rebuilt (updated).
* Keep this command running in your terminal while developing.
* To stop, press `Ctrl + C` in the terminal.

## File Structure

* `index.html`: Main website file.
* `input.css`: Source file containing Tailwind CSS directives.
* `style.css`: **Build Output** (The actual file loaded by the browser).
* `tailwind.config.js`: Tailwind CSS configuration file (specifies watch targets, etc.).

## Deployment

When uploading to a web server, upload the following files:

1.  `index.html`
2.  `style.css` (The latest built version)
3.  `image/` folder (Image assets)
4.  Any other JavaScript files used by the site.

> **Note**: The `node_modules` folder, `package.json`, `package-lock.json`, and `input.css` are development files and do not need to be uploaded to the production server.


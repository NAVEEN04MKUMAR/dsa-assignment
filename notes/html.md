# HTML Interview Notes

Short answers to common HTML interview questions, with examples.

## Contents

1. [What is HTML and what are its basic components?](#1-what-is-html-and-what-are-its-basic-components)
2. [What is the `<!DOCTYPE>` declaration?](#2-what-is-the-doctype-declaration)
3. [What is semantic HTML?](#3-what-is-semantic-html)
4. [Lists in HTML](#4-lists-in-html)
5. [`<div>` vs `<span>`](#5-div-vs-span)

---

## 1. What is HTML and what are its basic components?

HTML (HyperText Markup Language) is the standard language used to create and structure web pages. It describes the structure of a page using elements written as tags.

- **HyperText**: text with links that connect to other content.
- **Markup language**: tags mark up (label) parts of a document.

### Basic components

1. **Doctype declaration**: tells the browser which HTML version to use. It goes at the very top.

   ```html
   <!DOCTYPE html>
   ```

2. **`<html>` element**: the root element that wraps all content.

   ```html
   <html lang="en">
     <!-- Content goes here -->
   </html>
   ```

3. **`<head>` section**: metadata that is not shown on the page itself.
   - `<title>`: the title shown in the browser tab
   - `<meta>`: character set, viewport, description, author
   - `<link>`: external resources such as stylesheets
   - `<script>`: JavaScript

   ```html
   <head>
     <meta charset="UTF-8">
     <title>My Web Page</title>
     <link rel="stylesheet" href="styles.css">
   </head>
   ```

4. **`<body>` section**: the visible content (text, images, links, ...).

   ```html
   <body>
     <h1>Welcome to My Website</h1>
     <p>This is a paragraph.</p>
   </body>
   ```

5. **Elements**: defined by tags in angle brackets. Most have an opening and a closing tag; void elements such as `<img>`, `<br>` and `<input>` have no closing tag.

   ```html
   <p>This is a paragraph.</p>
   ```

6. **Attributes**: extra information about an element, written as `name="value"` pairs in the opening tag.

   ```html
   <img src="image.jpg" alt="A description of the image" width="300">
   ```

## 2. What is the `<!DOCTYPE>` declaration?

`<!DOCTYPE>` tells the browser which version of HTML the document uses, so the page is rendered consistently.

**Key functions**

- **Selects the HTML version.** Modern pages use the HTML5 doctype `<!DOCTYPE html>`.
- **Triggers standards mode.** The browser renders according to modern web standards instead of *quirks mode* (legacy behaviour that emulates very old browsers).
- **Improves cross-browser consistency.**

The HTML5 doctype is short, case-insensitive, and needs no DTD reference:

```html
<!DOCTYPE html>
```

HTML 4.01 doctypes referenced a DTD, for example:

```html
<!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01//EN" "http://www.w3.org/TR/html4/strict.dtd">
```

**Without a doctype**, browsers switch to quirks mode. CSS (for example the box model) may then behave differently across browsers, and layouts can break.

## 3. What is semantic HTML?

Semantic HTML means using elements whose names describe their meaning and purpose, not just their appearance. This helps browsers, search engines, screen readers and other developers understand the page.

| Tag | Purpose |
| --- | --- |
| `<header>` | Introductory content or the header of a page or section |
| `<nav>` | A block of navigation links |
| `<main>` | The main content of the document (once per page) |
| `<article>` | Self-contained content such as a blog post |
| `<section>` | A thematic group of related content, usually with a heading |
| `<aside>` | Content related to the main content, such as a sidebar |
| `<footer>` | Footer of a page or section (copyright, contact info) |
| `<figure>` | Self-contained content such as an image or diagram |
| `<figcaption>` | Caption for a `<figure>` |
| `<time>` | A date or time (`<time datetime="2024-12-11">`) |

## 4. Lists in HTML

### Ordered list (`<ol>`)

Items in a sequence, numbered by default. Each item is an `<li>`.

```html
<ol>
  <li>Preheat the oven.</li>
  <li>Mix the ingredients.</li>
  <li>Bake the mixture.</li>
</ol>
```

### Unordered list (`<ul>`)

Items without a specific order, shown with bullets by default.

```html
<ul>
  <li>Milk</li>
  <li>Bread</li>
  <li>Eggs</li>
</ul>
```

### Description list (`<dl>`)

Terms (`<dt>`) with their descriptions (`<dd>`).

```html
<dl>
  <dt>HTML</dt>
  <dd>A markup language for creating web pages.</dd>
  <dt>CSS</dt>
  <dd>A stylesheet language used for styling web pages.</dd>
</dl>
```

| Type | Tag | Purpose | Default style |
| --- | --- | --- | --- |
| Ordered list | `<ol>` | Sequential items | Numbers |
| Unordered list | `<ul>` | Non-sequential items | Bullets |
| Description list | `<dl>` | Terms with descriptions | Indented descriptions |

## 5. `<div>` vs `<span>`

**`<div>`** is a block-level element. It starts on a new line and takes the full width of its parent. It is used to group content for layout and structure.

```html
<div>
  <h1>Welcome to My Website</h1>
  <p>This is the home page content.</p>
</div>
```

**`<span>`** is an inline element. It takes only as much width as its content and does not start a new line. It is used to style or script a small piece of text.

```html
<p>
  I love <span style="color: red;">coding</span> and
  <span style="color: blue;">designing</span> websites.
</p>
```

| Feature | `<div>` | `<span>` |
| --- | --- | --- |
| Type | Block-level | Inline |
| Default behaviour | Full width, starts on a new line | Only as wide as its content, stays in line |
| Purpose | Structural grouping | Styling or scripting inline content |
| Content | Block or inline elements | Phrasing (inline) content only |
| Common use | Layouts, sections, containers | Highlighting part of a text |

Both are non-semantic. Prefer a semantic element (`<section>`, `<nav>`, `<strong>`, `<em>`, ...) when one fits.

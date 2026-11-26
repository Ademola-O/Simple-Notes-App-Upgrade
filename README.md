# Simple Notes App Upgrade

A notes app built with plain HTML, CSS and JavaScript. Write a title and some text, save it as a colour-coded note card, delete notes you no longer need, and switch between light and dark mode. No frameworks and nothing to install.

<img src='Screenshot 2026-11-26 at 06.46.23.png'>

<img src='Screenshot 2026-11-26 at 06.46.49.png'>

**Live demo:** <!-- paste your GitHub Pages link here, if enabled -->

## What's new in this version

This version is a visual upgrade. The JavaScript is unchanged, and all the changes are in `style.css` (plus an optional font link in the HTML).

| | Before | Now |
|---|---|---|
| **Background** | Flat grey | Soft gradient with blurred colour glows that stay fixed while you scroll |
| **Main card** | Plain white box | Frosted-glass card with a four-colour strip across the top |
| **Heading** | Plain text | Gradient text |
| **Font** | Arial | Poppins (with a system-font fallback) |
| **Inputs** | Small, square-ish boxes | Larger rounded boxes, a bolder title box and a glowing ring on focus |
| **Save button** | Flat blue | Gradient button that lifts on hover and presses down when clicked |
| **Note cards** | All the same blue edge | Colour-coded: the cards cycle through four accent colours and lift on hover |
| **Note text** | Typed line breaks were lost | Line breaks are kept, and very long words wrap instead of breaking the layout |
| **Delete button** | Unstyled default browser button | Small round ✕ that turns red on hover |
| **Empty state** | Blank space | "Your notes will appear here ✨" box, which returns after you delete the last note |
| **Theme button** | Square button | Round button that tilts when you hover over it |
| **Dark mode** | Basic colour swap | Redesigned palette, with dark button text so it stays readable on the light accent colour |
| **Accessibility** | None added | Keyboard focus outlines and reduced-motion support |
| **Small screens** | Basic | Extra spacing rules for phones |
| **Code organisation** | Short comments | Sectioned, commented CSS with a warning about the delete animation |

## Features

- **Write notes** with a title and content
- **Empty notes are rejected** with a message asking you to fill in both boxes
- **Colour-coded note cards** appear on the page as soon as you save
- **Delete notes** with the ✕ button, with a fade-out animation
- **Dark and light mode,** remembered the next time you visit
- **Friendly empty state** when there are no notes
- **Responsive layout** that works on desktop and mobile
- **Keyboard and reduced-motion friendly**

## Built with

- HTML5
- CSS3: variables, gradients, `backdrop-filter`, pseudo-elements, `:empty`, `:nth-child`, transitions, keyframe animations and `clamp()`
- JavaScript (no libraries)
- Browser `localStorage` (for the theme preference)
- Google Fonts (Poppins)

## Project structure

```
Simple-Notes-App-Upgrade/
├── index.html      The page structure
├── style.css       All styling, including the light and dark themes
├── notesApp.js     All the logic
└── README.md
```

## Running it

There's no build step and no server needed. Download or clone the project and open `index.html` in your browser.

To get the Poppins font, make sure these three lines are in the `<head>` of `index.html`, above the stylesheet link. Without them the app falls back to your system font.

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap" rel="stylesheet">
```

## How it works

1. `saveNote()` reads the title and content, trims extra spaces, and shows an alert if either box is empty.
2. It builds a new `<div class="note">` with `createElement`, fills it with the title, the text and a delete button, and adds it to the page with `appendChild`. Then it clears both boxes.
3. `deleteNote()` finds the note with `closest(".note")`, adds a class that plays a fade-out animation, and removes the note when the `animationend` event fires.
4. `toggleTheme()` toggles a `dark` class on the page, saves the choice in `localStorage` and swaps the icon. The saved theme is applied when the page loads.

## Design decisions

- **Theming with variables.** Every colour is a CSS variable. The dark theme redefines the same names under `body.dark`, so switching theme only needs one class to be toggled, and no individual element has to change.
- **The empty message uses CSS only.** The `:empty` selector matches the notes area only when it has nothing inside it, so the message appears and disappears on its own with no extra JavaScript.
- **Colour-coding without JavaScript.** `:nth-child(4n + 1)` and its siblings assign each note one of four accent colours in turn.
- **Reduced motion without breaking deletion.** People who ask their device to reduce motion get near-instant animations, not none. Deleting a note waits for the `animationend` event, so removing the animation completely would leave deleted notes on the page.
- **No animations inside a note.** `animationend` also fires for elements inside the note, which would remove the note too early. Inner elements use transitions only.

## Known limitations

- Notes are not saved. They disappear when the page is refreshed. Only the theme preference is remembered.
- Note text is currently inserted with `innerHTML`. It should use `textContent` so typed text can never be treated as code.
- New notes are added to the bottom of the list, not the top.
- Note colours are based on position, so deleting an earlier note shifts the colours of the ones below it.
- I haven't tested the styling across every browser. `backdrop-filter` (the frosted glass) may look flatter in some older ones, but the card is still readable.

## Ideas for next steps

- [ ] Save notes with `localStorage`
- [ ] Switch to `textContent` for note text
- [ ] Unique ids for each note, so colours can stay with a note
- [ ] Edit existing notes
- [ ] Search notes
- [ ] Timestamps, and newest notes first

## What I learned

- Building page elements with `createElement` and `appendChild`
- Finding related elements with `closest()`
- Waiting for the `animationend` event before removing an element
- Theming with CSS variables and a single toggled class
- Gradients, `backdrop-filter` and layered background effects
- `:empty`, `:nth-child`, `::before` and `::after` for effects with no extra HTML or JavaScript
- Respecting accessibility settings such as keyboard focus and reduced motion
- Remembering a preference with `localStorage`

## Author

Ademola Okesanjo ([GitHub](https://github.com/Ademola-O) · [LinkedIn](https://www.linkedin.com/in/ademola-o-400802130/))

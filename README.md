# ChaiTailwind

<div align="center">

![JavaScript](https://img.shields.io/badge/javascript-%23323330.svg?style=flat-square&logo=javascript&logoColor=%23F7DF1E)
![HTML5](https://img.shields.io/badge/html5-%23E34F26.svg?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/css3-%231572B6.svg?style=flat-square&logo=css3&logoColor=white)
![Zero Dependencies](https://img.shields.io/badge/dependencies-0-brightgreen.svg?style=flat-square)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](https://opensource.org/licenses/MIT)

</div>

A lightweight utility-first CSS engine built with plain JavaScript. Instead of writing CSS rules, you add classes like `chai-p-24`, `chai-bg-chai`, and `chai-text-center` to your HTML. The script scans the DOM, converts those classes into inline styles, and removes the original utility classes.

## Demo Video

![ChaiTailwind Demo](demo.mp4)


## What It Does

- Traverses the DOM after page load
- Detects every class that starts with `chai-`
- Parses utility tokens and maps them to CSS properties
- Applies styles inline with JavaScript
- Removes the parsed `chai-*` classes from the element
- Observes future DOM updates and styles new nodes automatically

## Supported Utility Categories

- Spacing: `p`, `px`, `py`, `pt`, `pr`, `pb`, `pl`, `m`, `mx`, `my`, `mt`, `mr`, `mb`, `ml`, `gap`
- Colors: `bg`, `text`, `border`
- Typography: text size, text alignment, font weight, line height, text transform
- Borders and radius: `border`, `border-1`, `border-red`, `rounded`, `rounded-24`, `rounded-full`
- Layout: `flex`, `flex-col`, `flex-wrap`, `grid`, `grid-cols-3`, `items-center`, `justify-between`
- Sizing: `w-160`, `w-full`, `h-56`, `min-h-screen`, `max-w-420`
- Visual polish: `shadow-md`, `opacity-80`

## Project Structure

- [index.html](/home/sahil/Desktop/Sahil/Cohort/Project/ChaiTailwind/index.html)
- [src/chai.js](/home/sahil/Desktop/Sahil/Cohort/Project/ChaiTailwind/src/chai.js)
- [src/app.js](/home/sahil/Desktop/Sahil/Cohort/Project/ChaiTailwind/src/app.js)

## How To Run

Because this is a plain static project, you can open `index.html` directly in the browser, or serve it locally:

```bash
python3 -m http.server 5500
```

Then visit `http://localhost:5500`.

## Demo Talking Points

Use these in your video:

1. Show an element with `chai-*` classes in the HTML.
2. Explain how `initChaiTailwind()` scans the DOM and parses each utility token.
3. Show that styles are written inline and the original utility classes are removed.
4. Click the live playground buttons to demonstrate runtime class parsing with the MutationObserver.
5. Walk through the parser in `src/chai.js` and the demo wiring in `src/app.js`.

## Submission Checklist

- Hosted project link
- Public GitHub repository
- Short walkthrough video
- Twitter/X post with screenshots, GitHub link, and hosted link

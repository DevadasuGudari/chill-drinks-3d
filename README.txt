# Chill & Co. – 3D Cool Drinks

A multi-page 3D cool drinks website made for practice. You can rotate real drink cans in 3D, browse the drinks and add them to a cart.

## Features

- 3D drink cans: Coca-Cola, Pepsi, Sprite, Fanta and Thums Up (built with Three.js)
- Shiny metal look, cold water drops and floating ice cubes
- Drag to rotate the can, click a small can picture to switch drinks
- Background color and big brand text change with each drink
- 4 pages: Home, Drinks, About and Cart
- Add to cart, change quantity and see the total price

## Pages

| Page | What it shows |
|------|---------------|
| Home | Big 3D drink with the drink switcher |
| Drinks | Cards for all drinks with "View in 3D" and "Add" buttons |
| About | Short info about the project |
| Cart | Selected drinks, quantity buttons and total |

## Tech Used

- HTML
- CSS
- JavaScript
- Three.js (loaded from a CDN)

## Project Structure

```
chill-drinks-3d/
├── index.html    # pages
├── style.css     # design
├── script.js     # 3D drinks and page logic
└── README.md
```

## How to Run

1. Download or clone this repo.
2. Open `index.html` in Chrome or Edge.
3. If the 3D does not show, open the folder in VS Code and use the **Live Server** extension.

An internet connection is needed for the Three.js library and the fonts.

## What I Learned

- Making 3D shapes with Three.js (cylinders, lights, reflections)
- Making a multi-page site with one HTML file and JavaScript
- Building a simple cart with JavaScript

## Note

Brand names belong to their owners. Only plain text names are used, with no real logos. This is a demo project for learning, and no real orders or payments happen here.

Generate a web-based game using React and TypeScript that can be played by 2 children under 5 years old. The game should run directly in a browser — no installation required.

🧒👧 Target Audience:
Designed for young children (age 3–5)

Requires simple interaction, bright visuals, and audio feedback

🎮 Game Concept:
Build a “Fruit Collecting Race”:

Two players compete side by side to collect matching fruits as quickly as possible

Each child controls a basket (one on the left, one on the right)

Fruits fall from the top of the screen

Kids move the baskets left/right to catch fruits

Each player has a target fruit shown (e.g., bananas or apples)

They must only catch their assigned fruit — catching the wrong fruit loses points

✅ Requirements:
🎨 Visual & UX
Use large buttons, simple layout, colorful graphics, and smooth animations

Use canvas or SVG or styled React components for rendering falling fruits

Must be responsive and usable on tablets or touch devices

🕹 Controls
Player 1: Left/right buttons on the left side

Player 2: Left/right buttons on the right side

Also support keyboard input (optional) for testing

🧠 Gameplay Mechanics
Game lasts for 60 seconds

Each correct fruit gives +1 point

Each wrong fruit gives -1 point

Show score counter for both players

Fun sound effects on catch / miss

Display winner at the end

🔧 Tech Stack
React + TypeScript

Use React state and simple animation loops

No external game engine (keep it lightweight and understandable)

🔊 Audio & Feedback
Play sound on successful fruit catch

Fun music in the background (optional)

Flash screen or show stars when a player wins

📁 Output
A single-page React app (App.tsx) with simple styling and stateful game logic

Use useState, useEffect, and maybe requestAnimationFrame for animations

Include comments to explain game logic

Suggest folder structure if game grows (e.g., components/, assets/, etc.)

Simple start command (npm start) with instructions

🧩 Bonus (Optional Features)
Let children pick their favorite fruit before the game starts

Add a short tutorial or 3-second countdown before starting

Use emojis 🍎🍌🍓 as fallback assets if images aren't loaded

Mobile-first design with large tap targets
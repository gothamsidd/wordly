# Wordle Clone

A word guessing game inspired by Wordle. Guess the 5-letter word in 6 tries and track your statistics.

## How to Play

1. Type a 5-letter word and press Enter
2. Color clues tell you how close you are:
   - Green: Letter is correct and in the right position
   - Yellow: Letter is in the word but wrong position
   - Gray: Letter is not in the word
3. Win by guessing the word correctly in 6 tries or less
4. A new word is released every day at midnight

## Features

- Daily word system - same word for everyone each day, resets at midnight
- Statistics tracking - games played, win percentage, streaks, and guess distribution
- Light/dark mode toggle
- Interactive keyboard with visual feedback
- Word validation - only accepts valid 5-letter words
- Persistent stats saved locally in your browser

## Tech Stack

- HTML5
- CSS3 with CSS variables for theme switching
- Vanilla JavaScript
- LocalStorage API for data persistence

## Getting Started

### Option 1: Open Directly
Just open `index.html` in your web browser. No setup needed.

### Option 2: Local Server
If you want to run it on a local server:

```bash
# Python 3
python -m http.server 8000

# Node.js
npx http-server

# PHP
php -S localhost:8000
```

Then open `http://localhost:8000` in your browser.

## Statistics

The game tracks:
- Games Played: Total number of games completed
- Win Percentage: Your success rate
- Current Streak: Consecutive daily wins
- Best Streak: Your longest winning streak
- Guess Distribution: Visual chart showing how many guesses it takes you

Click the statistics icon in the header to view your stats.

## Daily Word System

Uses a date-based seeding algorithm so everyone gets the same word on the same day. Creates a shared daily challenge.

## Theme Toggle

Switch between light and dark modes. Your preference is saved and persists across sessions.

## Responsive Design

Works on desktop, tablet, and mobile devices.

## Game Rules

- Each guess must be a valid 5-letter word
- You have 6 attempts to guess the word
- Letters are color-coded to show how close your guess was
- Once you complete today's puzzle, wait until tomorrow for a new word

## Tips

- Start with common vowels: A, E, I, O, U
- Use words with different letter combinations to eliminate possibilities
- Pay attention to the color feedback
- Try words that use letters you haven't tried yet

## Customization

To modify the game:

- Word List: Edit the `WORDS` array in `script.js` to add or remove words
- Colors: Modify the CSS variables in `styles.css` to change the color scheme
- Difficulty: Adjust the word list to include easier or harder words

## Notes

- Statistics are stored locally in your browser using localStorage
- The daily word resets at midnight based on your local timezone
- All game logic runs client-side - no server required

## Known Issues

None currently. If you find any bugs, feel free to report them.

## License

This project is open source and available for personal and educational use.

## Acknowledgments

Inspired by the original Wordle game by Josh Wardle. Built with vanilla JavaScript for learning and portfolio purposes.

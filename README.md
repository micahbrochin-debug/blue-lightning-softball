# Blue Lightning 8U Softball Team App

A comprehensive web application for managing the Blue Lightning 8U softball team, built with React and Tailwind CSS.

## Features

### 🏠 Landing Page
- Welcome screen with Sandy Plains logo
- Quick access to Game Lineups and Player Development
- Next game preview

### ⚡ Game Management
- **Schedule Overview**: View all games for the fall season
- **Batting Order**: Editable before game starts, locked during play
- **Field Positions**: Interactive diamond with drag-and-drop player positioning
- **Inning Switcher**: Navigate between 5 innings
- **Smart Randomization**: Fair distribution of batting positions and field placements
- **Print Functionality**: Generate printable lineup sheets

### 🥎 Player Development
- Individual player profiles
- Customizable focus areas (Batting, Ground Balls, Pop Ups, Catching, Throwing)
- Curated drill library with video links
- Progress tracking and encouragement badges

## Tech Stack

- **React 18** with Vite
- **Tailwind CSS** for styling
- **React Router** for navigation
- **Local Storage** for data persistence
- **HTML5 Drag & Drop** for field positioning

## Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm start
# or
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The app will be available at http://localhost:3000 (or the port shown in terminal).

## Team Colors & Branding

- **Columbia Blue**: #6CA0DC (primary)
- **Navy**: #0A2342 (headers/buttons)
- **Lightning Gold**: #FFD700 (accents)
- **White**: #FFFFFF (text on dark backgrounds)

## Assets

The following assets are included in `/public/assets/`:
- `sandy-plains-logo.png` - Sandy Plains Softball logo
- `softball-field.jpg` - Realistic softball field background for game positions
- `lightning-bolt.svg` - Lightning bolt icon (optional)

If assets are missing, the app will display appropriate text fallbacks.

## Roster

The app is pre-configured with the following players (first names only):
- Alyssa, Annika, Audrey, Catalina, Charlotte, Collins, Emilia, Harper, Parker

## Game Rules & Positions

- **5 innings per game** (no extras)
- **9 field positions**: P, C, 1B, 2B, 3B, SS, SF (short field), LF, RF
- **No center field** (8U league rule)
- **No bench players** (all 9 players play every inning)

## Usage Tips

### For Coaches
1. **Pre-Game**: Select a game, edit batting order if needed, then click "Start Game"
2. **During Game**: Use inning switcher to view/edit positions for each inning
3. **Position Changes**: Drag players on the diamond to swap positions
4. **Print**: Generate lineup sheet for dugout reference

### For Player Development
1. Select any player from the grid
2. Toggle focus areas based on what they need to work on
3. View recommended drills with video links
4. Settings are saved automatically

## Data Storage

- Game data (lineups, positions) saved to browser's localStorage
- Player focus areas saved per-player
- Data persists between sessions
- No backend required - fully client-side

## Responsive Design

- **Mobile-first** approach
- **iPad optimized** for dugout use
- **Large touch targets** (44px+) for easy tapping
- **High contrast** for outdoor visibility
- **Print-friendly** layouts

## Browser Support

- Chrome 88+
- Firefox 85+
- Safari 14+
- Edge 88+

## Contributing

This is a demo application. To modify:

1. Edit roster in `src/data/roster.js`
2. Update schedule in `src/data/schedule.js`
3. Modify drill library in `src/data/drills.js`
4. Customize colors in `tailwind.config.js`

## License

Built for the Blue Lightning 8U softball team, Fall 2025 season.
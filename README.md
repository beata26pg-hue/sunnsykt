Sunnsykt godt

Sunnsykt godt is a frontend demo of a modern Norwegian online shop focused on healthy food, positive shopping experiences and gamification.

The project combines a product catalogue and shopping cart with a points system, rewards, daily surprises and challenges.

The goal was to build a complete and engaging shopping experience using React, with a focus on reusable components, state management and responsive design.

Features

Shop
- Product catalogue with categories.
- Search and filtering.
- Product sorting.
- Grid and list views.
- Individual product pages.
- Responsive product cards.

Shopping cart
- Add and remove products.
- Update product quantities.
- Automatic calculation of totals.
- Cart data persisted in localStorage.

Gamification
- Points for selected products.
- Progress towards free shipping.
- Daily surprises.
- Special events and product challenges.
- Unlockable rewards and badges.
- Optional game mode to enable or disable gamification features.

My Page
- Overview of accumulated points.
- Loyalty rewards.
- Example purchase history.
- Achievement badges.

Technologies

- React:UI and component-based development.
- Vite:Development environment and build tool.
- JavaScript (ES6+): Application logic.
- React Router:Client-side routing.
- React Context API:Shared application state.
- CSS:Styling and responsive layouts.
- Lucide React:Icons.
- localStorage:Persistence of selected client-side data.

Project structure

src/
├── assets/
│
├── components/
│   ├── DailySurprise/
│   ├── EventCampaign/
│   ├── Footer/
│   ├── GameModeWidget/
│   ├── Header/
│   ├── Hero/
│   ├── MascotSpeechBubble/
│   │
│   ├── MyPage/
│   │   ├── Badges/
│   │   ├── Bonuses/
│   │   ├── PointsTotal/
│   │   ├── ShoppingHistory/
│   │   └── MyPage.css
│   │
│   ├── PointsProgress/
│   ├── ProductCard/
│   ├── ProductList/
│   ├── Search/
│   └── ShippingProgress/
│
├── context/
│   ├── CartContext.jsx
│   └── GameModeContext.jsx
│
├── data/
│   ├── products.js
│   └── events.js
│
├── layouts/
│   └── layout.jsx
│
├── pages/
│   ├── Shop.jsx
│   ├── Product.jsx
│   ├── Cart.jsx
│   ├── Events.jsx
│   └── MyPage.jsx
│
├── utils/
│
├── App.css
├── App.jsx
├── index.css
└── main.jsx

State management

The project uses React Context API to share state between components.

CartContext
- Manages shopping cart items.
- Handles adding, removing and updating quantities.
- Calculates total items and points.
- Calculates progress towards free shipping.
- Handles event-related rewards.

GameModeContext
- Controls whether gamification features are enabled.
- Saves the selected game mode in localStorage.


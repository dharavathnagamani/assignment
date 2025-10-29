# 1. Tech stack used

React.js (Hooks) -> UI development & component-based structure  
CSS3 / Flexbox -> Styling, layout, animations  
JavaScript ES6+ -> Logic for state updates & hover interactions
Poppins Font -> Modern UI typography

# 2. Project setup steps

1. Create React project
   npx create-react-app assignment

2. Move into project
   cd assignment

3. Add components inside src/Components folder
   mkdir Components
   touch Motivation.js TalkAnyTime.js TutorRelationshipScreen.js Home.js

4. Add styles folder
   mkdir Styles
   touch Home.css
   Motivation.css
   TalkAnyTime.css
   TutorRelationshipScreen.css
5. Run app
   npm start

# 3. Description of your component structure

src
├── Components
│ ├── Home.js -> Main UI for stacked animation
│ ├── Motivation.js -> First card content
│ ├── TalkAnyTime.js -> Second card content
│ └── TutorRelationshipScreen.js -> Third card content
├── Style->
│ └── Home.css -> Layout + animation styles
├── App.js -> Imports Home Component
└── index.js -> Root entry file

# 4. Explanation of how responsiveness and animations were handled

# Responsiveness

->flex layout makes stacking adapt across all screen sizes

->gap, padding, and % width used for mobile-friendly UI

->Can add @media rules for smaller screens

# Animations

->Smooth transition with CSS transition: all 0.6s ease;

->transform: translateY(-XXpx) applied on hover

->The last card uses a light transform value so it only moves slightly and never hides

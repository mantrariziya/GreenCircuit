# GreenCircuit

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Web3Forms](https://img.shields.io/badge/Web3Forms-6366F1?style=for-the-badge&logo=web&logoColor=white)](https://web3forms.com)

A multi-page static awareness website about electronic waste — covering its sources, environmental impacts, recycling processes, and global statistics. Built with pure HTML, CSS, and JavaScript.

## Why This Project?

E-waste is the fastest-growing waste stream in the world, yet most people are unaware of its scale and consequences. This project was built to present critical e-waste data in a clean, accessible, and visually engaging format — making the issue understandable for general audiences.

## Features

| Feature | Description |
|---------|-------------|
| Multi-page layout | 6 pages: Home, About, Sources, Impacts, Recycling, Contact |
| Responsive design | Mobile, tablet, and desktop breakpoints |
| Sticky navbar | Glassmorphism effect with hamburger menu on mobile |
| Scroll animations | IntersectionObserver-based staggered animations |
| Regional data | E-waste by region with animated progress bars |
| Substances table | Harmful substances, health effects, and environmental impact |
| Recycling process | 5-step process flow with supporting visuals |
| Contact form | Web3Forms API integration with client-side validation |
| Fully offline | All images downloaded locally — no CDN dependency |

## Tech Stack

| Technology | Purpose |
|------------|---------|
| HTML5 | Page structure and semantic markup |
| CSS3 | Styling, animations, CSS variables, responsive layout |
| Vanilla JavaScript | DOM manipulation, form validation, scroll animations |
| Web3Forms | Contact form submission (free API) |
| Google Fonts | Inter + Space Grotesk typography |
| IntersectionObserver API | Scroll-triggered animations |

## Project Structure

```
GreenCircuit/
├── index.html              # Homepage
├── pages/
│   ├── about.html          # E-waste definition, categories, lifecycle
│   ├── sources.html        # Household, industrial, medical, IT sources
│   ├── impacts.html        # Environmental & health impacts, substances table
│   ├── recycling.html      # Recycling process, materials, 4Rs
│   └── contact.html        # Contact form + FAQ
├── assets/
│   ├── css/
│   │   └── styles.css      # All styles, CSS variables, animations
│   ├── js/
│   │   └── script.js       # Navigation, form handling, scroll animations
│   └── images/             # 68 locally stored images (fully offline)
└── package.json
```

## Getting Started

No build tools or dependencies required — open directly in a browser.

```bash
git clone https://github.com/mantrariziya/GreenCircuit.git
cd GreenCircuit
```

Then open `index.html` in your browser.

### Contact Form Setup (Optional)

The contact form works in demo mode by default. To enable real email submissions:

1. Sign up at [web3forms.com](https://web3forms.com) — free
2. Get your access key
3. Replace `YOUR_ACCESS_KEY_HERE` in `pages/contact.html` and `assets/js/script.js`

## Security

- No API keys or credentials are committed to the repository
- The Web3Forms access key is stored as a placeholder — replace locally
- All external image dependencies removed — images served locally

## Roadmap

- Add search/filter functionality for e-waste recycling centers by location
- Add a quiz section to test e-waste awareness
- Dark/light mode toggle
- Translate content to Urdu/Hindi

## Author

[![GitHub](https://img.shields.io/badge/GitHub-mantrariziya-181717?style=flat&logo=github)](https://github.com/mantrariziya)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-mantra--riziya-0A66C2?style=flat&logo=linkedin)](https://linkedin.com/in/mantra-riziya-7aa1752b6)
[![Email](https://img.shields.io/badge/Email-riziyamantra@gmail.com-D14836?style=flat&logo=gmail)](mailto:riziyamantra@gmail.com)

## License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.

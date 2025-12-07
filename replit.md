# Overview

This is a personal academic blog for Ítalo Silva dos Santos, a Brazilian computer science student documenting his research journey toward master's and doctoral degrees. The blog focuses on scientific research, particularly investigating how modern technology affects learning processes and human development. The primary research thesis explores "The Paradox of Instant Response: How Technological Convenience Compromises the Learning Process and the Search for Purpose."

The website is a static HTML/CSS/JavaScript portfolio showcasing academic research articles, personal profile information, and a timeline of academic achievements.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture

**Technology Stack:**
- Pure HTML5, CSS3, and vanilla JavaScript (ES6+)
- No frameworks or external libraries
- Google Fonts for typography (Inter and Merriweather)

**Rationale:** The project deliberately avoids frameworks to maintain simplicity, fast load times, and maximum control over the codebase. This is appropriate for a static content site that doesn't require complex state management or reactive updates.

**Structure:**
- Multi-page application with separate HTML files for each major section (home, profile, research listing)
- Individual research articles stored as separate HTML files in `/pesquisas/` directory
- Global styles in a single CSS file
- Minimal JavaScript for navigation enhancements

## Content Management

**Research Article System:**
- Template-based approach using `_template.html` for creating new research articles
- Manual content creation with inline documentation
- Articles are added by:
  1. Copying the template file
  2. Filling in marked sections
  3. Manually adding a card entry to `pesquisas.html`

**Pros:**
- Simple to understand and maintain
- No build process or dependencies
- Complete version control of all content

**Cons:**
- Manual updates required for new content
- No dynamic content loading
- Repetitive navigation markup across pages

## Styling System

**CSS Architecture:**
- Single global stylesheet with CSS custom properties (variables)
- Modern design system with defined color palette, spacing scale, shadows, and typography
- Responsive design using CSS media queries
- BEM-like naming conventions for components

**Design Tokens:**
- Color system with primary, secondary, accent, and semantic colors
- Typography scale using custom font stacks
- Spacing system with predefined sizes (xs to 2xl)
- Shadow system for depth hierarchy
- Transition variables for consistent animations

## Navigation & Routing

**Approach:** Traditional multi-page navigation with server-side routing (static file serving)

**Active Link Detection:** Client-side JavaScript marks the current page's navigation link by comparing URL pathname with link hrefs

## Image Handling

**Profile Photo:** Currently uses external GitHub avatar URL with inline documentation for switching to local images

**Recommended Approach:** Store images in an `/imagens/` directory (Portuguese naming convention used throughout the project)

# External Dependencies

## Third-Party Services

**Google Fonts API:**
- Fonts: Inter (sans-serif) and Merriweather (serif)
- Used for typography throughout the site
- Loaded via CDN link in CSS

## Browser APIs

- DOM API for navigation highlighting
- Date API for date formatting utilities

## Future Considerations

The project currently has no database, authentication, or backend services. All content is static HTML. If the project scales, potential additions might include:
- Content Management System for easier article publishing
- Search functionality for research articles
- Comment system for academic discussion
- Analytics for tracking engagement
- RSS feed for research updates
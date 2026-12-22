// Customize this file for a person/site. Keep the renderer and CSS shared.
export const siteConfig = {
  title: 'Your Name',
  subtitle: 'A little map of what I do',
  template: {
    background: '#f4f2ed',
    headerBackground: '#183b35',
    headerText: '#fffdf8',
    gridLine: '#183b35',
    cellBackground: '#fffdf8',
    centerBackground: '#183b35',
    centerText: '#fffdf8',
    accent: '#e2a45c',
    fontFamily: 'Georgia, "Times New Roman", serif',
    columns: 3,
    rows: 3,
    aspectRatio: '3 / 2',
  },
  cells: [
    { id: 'NW', title: 'About', color: '#f1d5bb', description: 'A short introduction.', links: [{ label: 'Read my bio', href: 'https://example.com' }] },
    {
      id: 'NC',
      title: 'Work Now',
      color: '#d8e5d9',
      description: 'What I am focused on right now.',
      cards: [
        { cardTitle: 'Current Focus', description: 'What I am focused on right now.' },
        { cardTitle: 'Next Up', description: 'Add another current priority here.' },
      ],
    },
    { id: 'NE', title: 'Posts and Writing', color: '#d9e1f2', description: 'Articles, essays, and ideas.', links: [{ label: 'Read more', href: 'https://example.com' }] },
    { id: 'CW', title: 'Projects A', color: '#f0e3a9', description: 'Selected projects and things I have made.', links: [{ label: 'View projects', href: 'https://example.com' }] },
    { id: 'CC', title: 'Your Name', color: '#183b35', description: 'A one-line introduction goes here.' },
    { id: 'CE', title: 'Projects B', color: '#e8d5e3', description: 'Another collection of projects and things I have made.' },
    { id: 'SW', title: 'Experience', color: '#d7e8e6', description: 'Where I have been and what I have learned.' },
    { id: 'SC', title: 'Interests', color: '#f3d8d4', description: 'The things I enjoy outside of work.' },
    { id: 'SE', title: 'Contact', color: '#e7dfc9', description: 'Get in touch.', links: [{ label: 'Send an email', href: 'mailto:hello@example.com' }] },
  ],
}

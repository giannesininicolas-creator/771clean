/**
 * Nav — global header
 * - Logo + wordmark (STX/771Agency) both link to homepage
 * - Desktop links: The Winning Strategy, Schedule, Results (real pages), About, Get Started
 * - Pricing removed from header (kept as homepage section)
 */

const Nav = ({ scrollY, getStartedHref = 'index.html#pricing', active = 'home' }) => {
  const w = useWindowWidth();
  const mobile = w < 768;
  const compact = w < 1200 && !mobile;
  const scrolled = (scrollY || 0) > 40;
  const [menuOpen, setMenuOpen] = React.useState(false);

  const NAV_ITEMS = [
    { label: 'The Winning Strategy', href: 'Services.html', id: 'services' },
    { label: 'Schedule',             href: 'Schedule.html', id: 'schedule' },
    { label: 'Results',              href: 'Results.html',  id: 'results'  },
    { label: 'About',                href: 'About.html',    id: 'about'    },
    { label: 'Legal',                href: 'Legal.html',    id: 'legal'    },
  ];

  const linkColor = (id) => active === id ? '#FFFFFF' : '#A3A3A3';

  return (
    <>
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        padding: mobile ? '0 20px' : '0 48px',
        height: '64px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        backdropFilter: scrolled ? 'blur(24px) saturate(180%)' : 'blur(8px)',
        WebkitBackdropFilter: scrolled ? 'blur(24px) saturate(180%)' : 'blur(8px)',
        background: scrolled ? 'rgba(5,5,8,0.88)' : 'rgba(5,5,8,0.35)',
        borderBottom: scrolled ? '1px solid rgba(255,255,255,0.05)' : '1px solid transparent',
        transition: 'background 500ms cubic-bezier(0.16,1,0.3,1), border-color 500ms',
      }}>
        <a href="index.html" style={{
          display: 'flex', alignItems: 'center', gap: '10px',
          textDecoration: 'none', cursor: 'pointer',
        }}>
          <img src="https://aesthetics-media.b-cdn.net/ChatGPT%20Image%2026%20avr.%202026%2C%2013_35_50.png" alt="771Agency"
            style={{ width: '30px', height: '30px', objectFit: 'contain', transition: 'transform 300ms' }}
            onMouse

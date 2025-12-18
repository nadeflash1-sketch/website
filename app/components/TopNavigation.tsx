'use client';

export default function TopNavigation() {
  const navItems = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Scientific Events', href: '#events' },
    { label: 'Proshow', href: '#proshows' },
    { label: 'Register Now', href: '#register', isHighlight: true },
  ];

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        backgroundColor: 'transparent',
        backdropFilter: 'blur(4px)',
        padding: '1.5rem 2rem',
        pointerEvents: 'auto',
      }}
    >
      {/* CENTERED NAVIGATION */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '1rem',
          flexWrap: 'wrap',
        }}
      >
        {navItems.map((item) => (
          <a
            key={item.label}
            href={item.href}
            onClick={(e) => handleClick(e, item.href)}
            style={{
              textAlign: 'center',
              color: 'white',
              backgroundColor: 'transparent',
              border: item.isHighlight ? '2px solid rgba(255, 150, 150, 0.7)' : '2px solid rgba(255, 255, 255, 0.8)',
              borderRadius: '12px', // Rounded rectangle, not pill
              padding: '0.625rem 1.5rem',
              fontSize: '0.95rem',
              fontWeight: 500,
              whiteSpace: 'nowrap',
              transition: 'all 0.3s ease',
              boxShadow: item.isHighlight
                ? '0 0 15px rgba(255, 100, 100, 0.4)'
                : '0 0 12px rgba(255, 255, 255, 0.25)',
              textDecoration: 'none',
              cursor: 'pointer',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow = '0 0 22px rgba(255, 80, 80, 0.6)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = item.isHighlight
                ? '0 0 15px rgba(255, 100, 100, 0.4)'
                : '0 0 12px rgba(255, 255, 255, 0.25)';
            }}
          >
            {item.label}
          </a>
        ))}
      </div>
    </nav>
  );
}


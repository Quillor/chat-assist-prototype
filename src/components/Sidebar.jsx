import { NavLink, useLocation } from 'react-router-dom';

const links = [
  { label: 'Practice View', to: '/practice' },
  { label: 'Enterprise', to: '/enterprise' },
  { label: 'Deploy', to: '/deploy' },
  { label: 'Builder', to: '/builder/step-1' },
];

export default function Sidebar() {
  const location = useLocation();

  const isActive = (to) => {
    if (to === '/builder/step-1') {
      return location.pathname.startsWith('/builder');
    }
    if (to === '/deploy') {
      return location.pathname === '/deploy' || location.pathname === '/deploy-confirm';
    }
    return location.pathname === to;
  };

  return (
    <aside className="w-[200px] min-w-[200px] bg-ca-sidebar h-full flex flex-col py-2">
      {links.map((link) => (
        <NavLink
          key={link.to}
          to={link.to}
          className={() =>
            `block px-4 py-3 text-[13px] transition-colors ${
              isActive(link.to)
                ? 'text-white bg-ca-hover border-l-[3px] border-ca-blue'
                : 'text-ca-text-secondary border-l-[3px] border-transparent hover:bg-ca-hover'
            }`
          }
        >
          {link.label}
        </NavLink>
      ))}
    </aside>
  );
}

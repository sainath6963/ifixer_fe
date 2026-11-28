import { useEffect, useRef } from 'react';
import { NavLink, Outlet, ScrollRestoration, useLocation } from 'react-router-dom';
import { setMobileMenuOpen } from '@/features/ui/ui-slice';
import { GoogleReviewLink, WebsiteActivity } from '@/features/website/website-activity';
import { shopDetails } from '@/config/shop-details';
import { useScrollReveals } from '@/features/repair/use-scroll-reveals';
import { MotionProvider, MotionToggle } from '@/features/repair/motion-provider';
import { useMotion } from '@/features/repair/motion-context';
import { BrandLogo } from '@/app/components/brand-logo';
import { useAppDispatch, useAppSelector } from '../hooks';

const navigation = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Book a repair', to: '/book-repair' },
  { label: 'Our Story', to: '/story' },
  { label: 'Contact', to: '/contact' },
];

export function StorefrontLayout() {
  return (
    <MotionProvider>
      <StorefrontContent />
    </MotionProvider>
  );
}

function StorefrontContent() {
  const dispatch = useAppDispatch();
  const menuOpen = useAppSelector((state) => state.ui.mobileMenuOpen);
  const customer = useAppSelector((state) => state.session.customer);
  const menuButton = useRef<HTMLButtonElement>(null);
  const location = useLocation();
  const main = useRef<HTMLElement>(null);
  const { enabled } = useMotion();
  useScrollReveals(main, location.pathname, enabled);
  const closeMenu = () => dispatch(setMobileMenuOpen(false));

  useEffect(() => {
    dispatch(setMobileMenuOpen(false));
  }, [dispatch, location.pathname]);
  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        dispatch(setMobileMenuOpen(false));
        menuButton.current?.focus();
      }
    };
    const query = window.matchMedia('(min-width: 961px)');
    const closeOnDesktop = () => {
      if (query.matches) dispatch(setMobileMenuOpen(false));
    };
    window.addEventListener('keydown', closeOnEscape);
    query.addEventListener('change', closeOnDesktop);
    return () => {
      window.removeEventListener('keydown', closeOnEscape);
      query.removeEventListener('change', closeOnDesktop);
    };
  }, [dispatch, menuOpen]);

  return (
    <>
      <div className="site-shell repair-site" data-motion={enabled ? 'on' : 'off'}>
        <div className="motion-progress" aria-hidden="true" />
        <WebsiteActivity />
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <div className="repair-announcement">A little care. A longer life for your phone.</div>
        <header className="site-header repair-header">
          <NavLink className="brand" to="/" aria-label="iFixer home" onClick={closeMenu}>
            <BrandLogo />
          </NavLink>
          <nav className="desktop-nav" aria-label="Primary navigation">
            {navigation.map((item) => (
              <NavLink end={item.to === '/'} key={item.to} to={item.to} onClick={closeMenu}>
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="header-actions">
            <MotionToggle />
            <NavLink className="repair-account-link" to="/account" onClick={closeMenu}>
              {customer?.name?.split(' ')[0] || 'My account'} <span aria-hidden="true">↗</span>
            </NavLink>
            <button
              ref={menuButton}
              className="menu-button"
              type="button"
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => dispatch(setMobileMenuOpen(!menuOpen))}
            >
              {menuOpen ? 'Close' : 'Menu'} <span aria-hidden="true">{menuOpen ? '×' : '☰'}</span>
            </button>
          </div>
          <nav
            className="mobile-nav"
            id="mobile-navigation"
            aria-label="Mobile navigation"
            data-open={menuOpen}
          >
            {navigation.map((item) => (
              <NavLink end={item.to === '/'} key={item.to} to={item.to} onClick={closeMenu}>
                {item.label}
              </NavLink>
            ))}
            <NavLink to="/account" onClick={closeMenu}>
              My account
            </NavLink>
          </nav>
        </header>
        <main id="main-content" tabIndex={-1} ref={main}>
          <Outlet />
        </main>
        <footer className="site-footer repair-footer">
          <div>
            <NavLink className="brand" to="/" aria-label="iFixer home">
              <BrandLogo />
            </NavLink>
            <p>
              A fresh start for your phone.
              <br />A little less interruption to your day.
            </p>
            {shopDetails.phoneHref && (
              <a className="repair-footer__contact" href={shopDetails.phoneHref}>
                Call {shopDetails.phoneDisplay}
              </a>
            )}
            {shopDetails.whatsappHref && (
              <a
                className="repair-footer__contact repair-footer__contact--secondary"
                href={shopDetails.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp us ↗
              </a>
            )}
            {shopDetails.address && <p className="repair-footer__address">{shopDetails.address}</p>}
          </div>
          <nav className="repair-footer__nav" aria-label="Footer navigation">
            <div>
              <p>EXPLORE</p>
              <NavLink to="/services">Repair services</NavLink>
              <NavLink to="/book-repair">Book a repair</NavLink>
              <NavLink to="/about">About iFixer</NavLink>
              <NavLink to="/story">Our Story</NavLink>
              <NavLink to="/contact">Contact</NavLink>
              <NavLink to="/water-damage-policy">Water damage policy</NavLink>
              <GoogleReviewLink>Review us on Google ↗</GoogleReviewLink>
            </div>
            <div>
              <p>YOUR ACCOUNT</p>
              <NavLink to="/account">My account</NavLink>
              <NavLink to="/account/orders">Order history</NavLink>
              <details className="repair-legacy-links">
                <summary>Previous store</summary>
                <NavLink to="/catalog">Store catalog</NavLink>
                <NavLink to="/cart">Shopping bag</NavLink>
                <NavLink to="/account/wishlist">Saved products</NavLink>
              </details>
            </div>
          </nav>
          <div className="repair-footer__bottom">
            <p>© {new Date().getFullYear()} iFixer. All rights reserved.</p>
            <span>CARE THAT KEEPS YOU CONNECTED.</span>
          </div>
        </footer>
      </div>
      <ScrollRestoration />
    </>
  );
}

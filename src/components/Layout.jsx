import { Outlet } from 'react-router-dom';
import { Footer } from './Footer';
import { Header } from './Header';
import { ScrollToTop } from './ScrollToTop';
import { SkipLink } from './SkipLink';
import { WishlistAnnouncer } from './WishlistAnnouncer';

/** App shell: skip link, header, routed main content, footer, live region. */
export function Layout() {
  return (
    <div className="site" id="top">
      <SkipLink />
      <Header />
      <main id="main" className="site-main" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
      <ScrollToTop />
      <WishlistAnnouncer />
    </div>
  );
}

export default Layout;

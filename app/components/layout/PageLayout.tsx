import type { ReactNode } from 'react';
import Footer from './Footer';
import Header from './Header';
import style from '~/layout.module.css';

/** The page frame shared by every route: header, centered main column, footer. */
const PageLayout = ({ children }: { children: ReactNode }) => (
  <div className={style.expand} style={{ width: '100%', height: '100%' }}>
    <Header />
    <main className="center-section">{children}</main>
    <Footer />
  </div>
);

export default PageLayout;

import { Outlet } from 'react-router';
import { Header } from './header/Header';

export const Layout = () => {
  return (
    <>
      <Header />
      <main className="main" id="main">
        <Outlet />
      </main>
    </>
  );
};

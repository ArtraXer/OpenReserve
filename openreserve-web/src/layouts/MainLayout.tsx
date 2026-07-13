import { Outlet } from 'react-router-dom';

function MainLayout() {
    return (
        <>
            <header>
                <h1>OpenReserve</h1>
            </header>
            <main>
                <Outlet />
            </main>
            <footer>
                <small>© {new Date().getFullYear()} OpenReserve. All rights reserved.</small>
            </footer>
        </>
    );
}

export default MainLayout;
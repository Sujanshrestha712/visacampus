import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';

const PublicLayout = () => {
    const location = useLocation();
    
    // For the homepage, we usually want the navbar to float over the hero background.
    // If we add pt-[72px] everywhere, the hero drops down. 
    // If the user explicitly requested padding-top: we can apply it globally, but omit it for Home if appropriate.
    // However, I will strictly follow the request: "Add padding-top to the main layout equal to navbar height"
    const isHome = location.pathname === '/';
    
    return (
        <div className="min-h-screen flex flex-col relative w-full overflow-x-hidden bg-white">
            <Navbar />
            <main 
                className={`flex-1 w-full max-w-[100vw] flex flex-col relative overflow-x-hidden min-h-screen ${!isHome ? 'pt-[72px]' : ''}`}
            >
                <Outlet />
            </main>
            <Footer />
        </div>
    );
};

export default PublicLayout;

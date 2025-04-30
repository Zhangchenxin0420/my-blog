
import './index.css'
import {
    Navbar,
    NavBody,
    NavItems,
    MobileNav,
    NavbarLogo,
    MobileNavHeader,
} from "@/components/ResizableNavbar/index.tsx";
function Header() {
    const navItems = [
        {
          name: "首页",
          link: "",
        },
        {
          name: "关于我",
          link: "about",
        },
        {
          name: "面试题",
          link: "interview",
        },
    ];
    const darkModeChange = () => {
        const root = document.documentElement;
        root.classList.toggle('dark');
        const lightTheme = document.getElementById('light-theme');
        const darkTheme = document.getElementById('dark-theme');
        if (lightTheme && lightTheme instanceof HTMLStyleElement) {
            lightTheme.disabled = document.documentElement.classList.value !== 'dark';
        }
        if (darkTheme && darkTheme instanceof HTMLStyleElement) {
            darkTheme.disabled = document.documentElement.classList.value === 'dark';
        }
    }
    return (
            <Navbar>
                <NavBody>
                    <NavbarLogo />
                    <NavItems items={navItems} />
                    <div className="flex items-center gap-4">
                        <div className='i-carbon-sun dark:i-carbon-moon cursor-pointer text-2xl' onClick={darkModeChange}></div>
                    </div>
                </NavBody>
                
                <MobileNav>
                    <MobileNavHeader>
                        <NavbarLogo />
                        <div className="flex items-center gap-4">
                            <div className='i-carbon-sun dark:i-carbon-moon cursor-pointer text-2xl' onClick={darkModeChange}></div>
                        </div>
                    </MobileNavHeader>
                </MobileNav>
            </Navbar>
    )
}
export default Header
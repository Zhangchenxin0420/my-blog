
import './index.css'
import {
    Navbar,
    NavBody,
    NavItems,
    MobileNav,
    NavbarLogo,
    NavbarButton,
    MobileNavHeader,
    MobileNavToggle,
    MobileNavMenu,
  } from "@/components/ResizableNavbar/index.tsx";
  import { useState } from "react";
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
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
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
                                {/* <NavbarButton variant="secondary">Login</NavbarButton>
                                <NavbarButton variant="primary">Book a call</NavbarButton> */}
                                <div className='i-carbon-sun dark:i-carbon-moon cursor-pointer' onClick={darkModeChange}></div>
                            </div>
                        </NavBody>
                
                        <MobileNav>
                            <MobileNavHeader>
                                <NavbarLogo />
                                <MobileNavToggle
                                    isOpen={isMobileMenuOpen}
                                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                                />
                            </MobileNavHeader>
                    
                            <MobileNavMenu
                                isOpen={isMobileMenuOpen}
                                onClose={() => setIsMobileMenuOpen(false)}
                            >
                                {navItems.map((item, idx) => (
                                    <a
                                        key={`mobile-link-${idx}`}
                                        href={item.link}
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className="relative text-neutral-600 dark:text-neutral-300"
                                    >
                                        <span className="block">{item.name}</span>
                                    </a>
                                ))}
                                <div className="flex w-full flex-col gap-4">
                                    <NavbarButton
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        variant="primary"
                                        className="w-full"
                                    >
                                        Login
                                    </NavbarButton>
                                    <NavbarButton
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        variant="primary"
                                        className="w-full"
                                    >
                                        Book a call
                                    </NavbarButton>
                                </div>
                            </MobileNavMenu>
                        </MobileNav>
                    </Navbar>
    )
}
export default Header
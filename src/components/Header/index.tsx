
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
          name: "Blog",
          link: "Blog",
        },
        {
          name: "面试题",
          link: "interview",
        },
    ];
    const darkModeChange = () => {
        document.startViewTransition(() => {
            //切换常规元素主题
            const root = document.documentElement;
            root.classList.toggle('dark');
            //切换markdown主题
            const lightTheme = document.getElementById('light-theme');
            const darkTheme = document.getElementById('dark-theme');
            if (lightTheme) {
                if ('disabled' in lightTheme) {
                    (lightTheme as HTMLStyleElement).disabled = document.documentElement.classList.value === 'dark';
                }
            }
            if (darkTheme) {
                if ('disabled' in darkTheme) {
                    (darkTheme as HTMLStyleElement).disabled = document.documentElement.classList.value !== 'dark';
                }
            }
        })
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
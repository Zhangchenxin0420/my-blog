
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
    const darkModeChange = (e: MouseEvent) => {

        const transition = document.startViewTransition(() => {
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
        // transition.ready.then(() => {
        //    // 由于我们要从鼠标点击的位置开始做动画，所以我们需要先获取到鼠标的位置
        //   const { clientX, clientY } = e

        //   // 计算半径，以鼠标点击的位置为圆心，到四个角的距离中最大的那个作为半径
        //   const radius = Math.hypot(
        //     Math.max(clientX, innerWidth - clientX),
        //     Math.max(clientY, innerHeight - clientY)
        //   )
        //   const clipPath = [
        //     `circle(0% at ${clientX}px ${clientY}px)`,
        //     `circle(${radius}px at ${clientX}px ${clientY}px)`
        //   ]
        //   const isDark = document.documentElement.classList.contains('dark')
        //   // 自定义动画
        //   document.documentElement.animate(
        //     {
        //       // 如果要切换到暗色主题，我们在过渡的时候从半径 100% 的圆开始，到 0% 的圆结束
        //       clipPath: isDark ? clipPath.reverse() : clipPath
        //     },
        //     {
        //       duration: 500,
        //       // 如果要切换到暗色主题，我们应该裁剪 view-transition-old(root) 的内容
        //       pseudoElement: isDark
        //         ? '::view-transition-old(root)'
        //         : '::view-transition-new(root)'
        //     }
        //   )
        // })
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
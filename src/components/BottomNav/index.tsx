import { NavLink } from "react-router-dom"
import './index.css'
function BottomNav(){
    const navItems = [
        {
          name: "首页",
          link: "",
          icon: 'i-carbon-home'
        },
        {
          name: "关于我",
          link: "about",
          icon: 'i-carbon-face-wink'
        },
        {
          name: "面试题",
          link: "interview",
          icon: 'i-carbon-container-image'
        },
    ];
    return(
        <div className="min-[64rem]:hidden bottom-nav fixed bottom-0 dark:bg-[rgba(11,11,13,.7)] w-full backdrop-blur-[12px] flex justify-around">
            {
                navItems.map((item, index) => (
                    <NavLink to={item.link} key={`link-${index}`} className={({ isActive }) => isActive ? '!text-[var(--light-main-color)] dark:!text-[var(--dark-main-color)]' : 'dark:!text-white'}>
                        <div className="flex flex-col items-center p-5">
                            <div className={item.icon + " " + 'text-2xl'}></div>
                            <div className="title-font">{item.name}</div>
                        </div>
                    </NavLink>
                ))
            }
        </div>
    )
}
export default BottomNav;
import { NavLink } from "react-router-dom"
import './index.css'
import ShinyText from '../ShinyText';
import AnimatedContent from '../AnimatedContent';
function Header() {
    return (
            <header className="NavHeader max-w-screen-xl position-sticky w-full mx-auto top-0 z-10 py-4">
                <AnimatedContent
                    distance={50}
                    direction="vertical"
                    reverse={ true }
                    config={{ tension: 80, friction: 20 }}
                    initialOpacity={0.2}
                    animateOpacity
                    scale={1}
                    threshold={0.2}
                >
                    <nav className="flex justify-between items-center h-16 title-font bg-[#0c0c0c] border-rd-[50px] px-8">
                            <div className="font-bold">
                                <ShinyText text="ZCX" disabled={false} speed={3} className='custom-class' />
                            </div>
                            <div className="flex items-center gap-4">
                                <NavLink to="" className={({ isActive }) => isActive ? 'link-active' : 'link-inactive'}>
                                    首页
                                </NavLink>
                                <NavLink to="about" className={({ isActive }) => isActive ? 'link-active' : 'link-inactive'}>
                                    关于我
                                </NavLink>
                                <NavLink to="interview" className={({ isActive }) => isActive ? 'link-active' : 'link-inactive'}>
                                    面试题
                                </NavLink>
                            </div>
                            <div>
                                <button className="i-carbon-sun dark:i-carbon-moon" />
                            </div>
                        </nav>
                </AnimatedContent>
            </header>
        
    )
}
export default Header
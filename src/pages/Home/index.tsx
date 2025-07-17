import ScrollVelocity from '../../components/ScrollVelocity';
import { AuroraBackground } from '../../components/AuroraBackground';
import SplitText from '../../components/SplitText';
const Home = () => {
    return(
      <AuroraBackground>
        <div className='revealFx'>
          <div className="max-screen">
            <div className='flex m-b items-center gap-2 mb-8'>
              <div className='i-carbon-face-wink text-[2rem] text-[var(--light-main-color)] dark:text-[var(--dark-main-color)]'></div>
              <SplitText
                text="你好，我是张辰鑫!"
                className="text-2xl font-semibold text-center"
                delay={100}
                duration={0.6}
                ease="power3.out"
                splitType="chars"
                from={{ opacity: 0, y: 40 }}
                to={{ opacity: 1, y: 0 }}
                threshold={0.1}
                rootMargin="-100px"
                textAlign="center"
              />
            </div>
            <div className='text-5xl lg:w-3/4 leading-18'>无限进步。<br />Crafting <span className='text-[var(--light-main-color)] dark:text-[var(--dark-main-color)]'>purpose driven experiences</span> that inspire & engage.</div>
            <div className='mt-10 flex items-center gap-10'>
              <div className='h-[1px] w-full bg-[#191920] dark:bg-[#4d4d4d]'></div>
              <div className='color-[#a9a9bd] whitespace-nowrap'>是非进退难断，不断亦难；愿生有去处，苍有归途</div>
            </div>
            <div className='flex mt-10 justify-between'>
              <div className='flex gap-5'>
                <div className='flex items-center cursor-pointer gap-1'><div className='i-carbon-logo-wechat'></div>WECHAT</div>
                <div className='flex items-center cursor-pointer gap-1'><div className='i-carbon-email'></div>EMAIL</div>
              </div>
              <div onClick={() => {}} className='cursor-pointer flex items-center gap-1'>
                更多关于我<div className='i-carbon-arrow-up-right'></div>
              </div>
            </div>
          </div>
          <div className='relative w-screen'>
            <ScrollVelocity
              texts={['React ✦ Vue ✦ JavaScript ✦ TypeScript ✦ HTML ✦ CSS ✦']} 
              velocity={100}
              className="text-[#dbdbdb] dark:text-[#303030] text-[3rem]"
            />
          </div>
        </div>
      </AuroraBackground>
    )
  }
  export default Home
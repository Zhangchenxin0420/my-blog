import ScrollVelocity from '../../components/ScrollVelocity';
import { AuroraBackground } from '../../components/AuroraBackground';
const Home = () => {
    return(
      <AuroraBackground>
        <div className='revealFx'>
          <div className="max-screen">
            <div className='flex m-b items-center gap-2'>
              <div className='i-carbon-face-wink text-[2rem] text-[#56af00] dark:text-[#b5ff6d]'></div>
              你好！我是张辰鑫，
            </div>
            <div className='text-[3vw] lg:w-3/4 leading-[4vw]'>无限进步。<br />Crafting <span className='text-[#56af00] dark:text-[#b5ff6d]'>purpose driven experiences</span> that inspire & engage.</div>
            <div className='mt-10 flex items-center gap-10'>
              <div className='h-[1px] w-full bg-[#191920] dark:bg-[#4d4d4d]'></div>
              <div className='color-[#a9a9bd]'>I work with brands globally to build pixel-perfect, engaging, and accessible digital experiences that drive results and achieve business goals.</div>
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
              texts={['React * Vue * JavaScript * TypeScript * HTML * CSS *']} 
              velocity={100}
              className="text-[#dbdbdb] dark:text-[#303030] text-[3rem]"
            />
          </div>
        </div>
      </AuroraBackground>
    )
  }
  export default Home
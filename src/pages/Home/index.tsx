import ScrollVelocity from '../../components/ScrollVelocity';
import { AuroraBackground } from '../../components/AuroraBackground';
import SplitText from '../../components/SplitText';
import ProfileCard from '../../components/ProfileCard';
import ScrollReveal from '../../components/ScrollReveal';
import Iridescence from '../../components/Iridescence';
import { useRef } from 'react';
const Home = () => {
  const revealFxRef = useRef<HTMLDivElement>(null)

    return(
      <div>
        <div className='w-[100vw] h-[100vh] fixed top-0'>
          <Iridescence
            color={[1, 1, 1]}
            mouseReact={false}
            amplitude={0.1}
            speed={1.0}
          />
          {/* <AuroraBackground></AuroraBackground> */}
        </div>
        <div className='revealFx' ref={revealFxRef}>
           <div className="max-screen mt-32">
             <div className='flex m-b items-center gap-2 mb-8'>
               <div className='i-carbon-face-wink text-[2rem] text-[var(--light-main-color)] dark:text-[var(--dark-main-color)]'></div>
               <SplitText
                 text="你好，我是张辰鑫!"
                 className="text-2xl font-semibold text-center"
                 delay={10}
                 duration={2}
                 ease="elastic.out(1, 0.3)"
                 splitType="chars"
                 from={{ opacity: 0, y: 40 }}
                 to={{ opacity: 1, y: 0 }}
                 threshold={0.1}
                 rootMargin="-100px"
                 textAlign="center"
               />
             </div>
             <div className='text-5xl lg:w-3/4 leading-18'>
               无限进步。
               <br />
               Crafting 
               <span className='text-[var(--light-main-color)] dark:text-[var(--dark-main-color)]'> purpose driven experiences </span> 
               that inspire & engage.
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
               texts={['React ✦ Vue ✦ JavaScript ✦ TypeScript ✦ HTML ✦ CSS ✦ Cesium ✦ ArcgisForJs']} 
               velocity={100}
               className="text-[#dbdbdb] dark:text-[#303030] text-[3rem]"
             />
           </div>
           <div className='text-center my-2.5'>
             <div className='i-carbon-chevron-down  text-[3rem]'></div>
           </div>
           <div className='max-screen min-[640px]:gap-16 min-[640px]:flex items-center mb-32'>
             <div className='text-center'>
               <ProfileCard
                 name="张辰鑫"
                 title="前端开发工程师"
                 handle="张辰鑫"
                 status="Online"
                 contactText="联系我"
                 avatarUrl="src/assets/images/avatar.png"
                 iconUrl="src/assets/images/iconpattern.png"
                 grainUrl="src/assets/images/grain.webp"
                 showUserInfo={true}
                 enableTilt={true}
                 onContactClick={() => console.log('Contact clicked')}
               />
             </div>
             <div>
               <ScrollReveal
                 baseOpacity={0}
                 enableBlur={true}
                 baseRotation={5}
                 blurStrength={10}
               >
                 我是一名位于南京的开发者！我专注于前端工程，致力于通过清晰的代码和周到的设计打造高品质的网页体验。
               </ScrollReveal>
             </div>
           </div>
         </div>
      </div>
      
      // <AuroraBackground>
      //   <div className='revealFx' ref={revealFxRef}>
      //     <div className="max-screen mt-32">
      //       <div className='flex m-b items-center gap-2 mb-8'>
      //         <div className='i-carbon-face-wink text-[2rem] text-[var(--light-main-color)] dark:text-[var(--dark-main-color)]'></div>
      //         <SplitText
      //           text="你好，我是张辰鑫!"
      //           className="text-2xl font-semibold text-center"
      //           delay={10}
      //           duration={2}
      //           ease="elastic.out(1, 0.3)"
      //           splitType="chars"
      //           from={{ opacity: 0, y: 40 }}
      //           to={{ opacity: 1, y: 0 }}
      //           threshold={0.1}
      //           rootMargin="-100px"
      //           textAlign="center"
      //         />
      //       </div>
      //       <div className='text-5xl lg:w-3/4 leading-18'>
      //         无限进步。
      //         <br />
      //         Crafting 
      //         <span className='text-[var(--light-main-color)] dark:text-[var(--dark-main-color)]'> purpose driven experiences </span> 
      //         that inspire & engage.
      //       </div>
      //       <div className='flex mt-10 justify-between'>
      //         <div className='flex gap-5'>
      //           <div className='flex items-center cursor-pointer gap-1'><div className='i-carbon-logo-wechat'></div>WECHAT</div>
      //           <div className='flex items-center cursor-pointer gap-1'><div className='i-carbon-email'></div>EMAIL</div>
      //         </div>
      //         <div onClick={() => {}} className='cursor-pointer flex items-center gap-1'>
      //           更多关于我<div className='i-carbon-arrow-up-right'></div>
      //         </div>
      //       </div>
      //     </div>
      //     <div className='relative w-screen'>
      //       <ScrollVelocity
      //         texts={['React ✦ Vue ✦ JavaScript ✦ TypeScript ✦ HTML ✦ CSS ✦ Cesium ✦ ArcgisForJs']} 
      //         velocity={100}
      //         className="text-[#dbdbdb] dark:text-[#303030] text-[3rem]"
      //       />
      //     </div>
      //     <div className='text-center my-2.5'>
      //       <div className='i-carbon-chevron-down  text-[3rem]'></div>
      //     </div>
      //     <div className='max-screen min-[640px]:gap-16 min-[640px]:flex items-center mb-32'>
      //       <div className='text-center'>
      //         <ProfileCard
      //           name="张辰鑫"
      //           title="前端开发工程师"
      //           handle="张辰鑫"
      //           status="Online"
      //           contactText="联系我"
      //           avatarUrl="src/assets/images/avatar.png"
      //           iconUrl="src/assets/images/iconpattern.png"
      //           grainUrl="src/assets/images/grain.webp"
      //           showUserInfo={true}
      //           enableTilt={true}
      //           onContactClick={() => console.log('Contact clicked')}
      //         />
      //       </div>
      //       <div>
      //         <ScrollReveal
      //           baseOpacity={0}
      //           enableBlur={true}
      //           baseRotation={5}
      //           blurStrength={10}
      //           scrollContainerRef={revealFxRef}
      //         >
      //           我是一名位于南京的开发者！我专注于前端工程，致力于通过清晰的代码和周到的设计打造高品质的网页体验。
      //         </ScrollReveal>
      //       </div>
      //     </div>
      //   </div>
      // </AuroraBackground>
    )
  }
  export default Home
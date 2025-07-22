import ScrollVelocity from '../../components/ScrollVelocity';
import { AuroraBackground } from '../../components/AuroraBackground';
import { AnimatedTestimonials } from '../../components/AnimatedTestimonials';
import SplitText from '../../components/SplitText';
import ProfileCard from '../../components/ProfileCard';
import ScrollReveal from '../../components/ScrollReveal';
import AnimatedContent from '../../components/AnimatedContent';
import { BoxReveal } from "@/components/BoxReveal";
import { InteractiveHoverButton } from "../../components/InteractiveHoverButton";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
const Home = () => {
  const revealFxRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    gsap.to(".downArrow", {
      yPercent: -80,
      duration: 1, // duration（动画时长）
      // delay: 1, // 延时
      repeat: -1, // 循环次数，-1 无限次；
      yoyo: true, //悠悠球，往复运动，配合repeat=-1使用
      stagger: 1, // 每个动画之间的时间
      // ease: "bounce.out", // 速度变化率
    });
  },[])
  const testimonials = [
    {
      quote:
        "政府土地招商系统，支持查看、编辑、上传土地信息，地图智能选址等功能，结合微信小程序，形成多端一体的智能招商数字一张图。",
      name: "雨花台区招商数字地图",
      designation: "Vue3、Vite、arcgis for js、ECharts",
      src: "src/assets/images/yhzs.png",
    },
    {
      quote:
        "政府土地招商系统，以三维地图方式展现，支持查看、编辑、上传土地信息，地图智能选址等功能。",
      name: "创新板桥招商数字地图",
      designation: "Vue3、Vite、Cesium、ECharts",
      src: "src/assets/images/bqzs.png",
    },
    {
      quote:
        "基于ArcGisForJS开发，以《试点工作方案》为建设依据，在南京市“多规合一”信息平台的基础上，集成试点区域范围地上、地表、地下的现状和规划数据，建立具有规划审查、建筑设计方案审查、施工图审查、竣工验收备案等功能的三维可视化的CIM平台，探索建设智慧城市基础性平台。",
      name: "南京市城市信息模型(CIM)平台",
      designation: "Vue3、webpack、arcgis for js、ECharts",
      src: "src/assets/images/nj.png",
    },
    {
      quote:
        "基于ArcGisForJS开发，以“全业务需求”为导向，以三维模型为空间底板，动态汇聚建筑、道路、轨道等多类信息模型，融合城市过去、现在、未来海量时空信息和感知信息，完成六类五级资源目录体系建设，汇聚了300余项数据服务，构建了临空“全时态、全空间、全要素”的城市数字底座。",
      name: "大兴国际机场临空经济区（廊坊）城市信息模型（CIM）平台",
      designation: "Vue3、webpack、arcgis for js、ECharts",
      src: "src/assets/images/langfang.png",
    },
    {
      quote:
        "基于ArcGisForJS开发，包含用地规划、土地出让、历史建筑、地下空间、全生命周期五大模块。",
      name: "南京市南部新城智慧规划系统",
      designation: "Vue3、webpack、arcgis for js、ECharts",
      src: "src/assets/images/nbxc.png",
    },
  ];
    return(
      <div>
        <div className='w-[100vw] h-[100vh] fixed top-0'>
          <AuroraBackground> </AuroraBackground>
        </div>
        <div className='revealFx' ref={revealFxRef}>
          <div className='h-[100vh] max-[64rem]:h-[93vh] pt-[150px] flex flex-col justify-between'>
            <div className="max-screen">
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
             <BoxReveal boxColor={"#56af00"} duration={0.5}>
                <p className="text-[3.5rem] max-[64rem]:text-[2.5rem] font-semibold">
                   无限进步<span className="text-[var(--light-main-color)] dark:text-[var(--dark-main-color)]">.</span>
                </p>
              </BoxReveal>
              <BoxReveal boxColor={"#56af00"} duration={0.5}>
                <p className="text-[3.5rem] max-[64rem]:text-[2.5rem] font-semibold">
                   Crafting<span className="text-[var(--light-main-color)] dark:text-[var(--dark-main-color)]"> purpose driven experiences </span>that inspire & engage.
                </p>
              </BoxReveal>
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
           <div className='text-center my-2.5 w-screen'>
             <div className='i-carbon-chevron-down  text-[3rem] downArrow'></div>
           </div>
          </div>
          <AnimatedContent
            distance={150}
            direction="vertical"
            reverse={false}
            duration={1.2}
            ease="bounce.out"
            initialOpacity={0.2}
            animateOpacity
            scale={1.1}
            threshold={0.2}
            delay={0.3}
          >
            <div className='text-center my-2.5 w-screen text-2xl font-bold' id='aboutMe'>
              关于我
            </div>
            <div className='max-screen'>
              <div className='md:gap-16 md:flex items-center'>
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
                  />
                </div>
                <div>
                  <div className='text-3xl'>
                    我是一名位于南京的开发者！我专注于前端工程，致力于通过清晰的代码和周到的设计打造高品质的网页体验。
                  </div>
                  <InteractiveHoverButton>联系我</InteractiveHoverButton>
                </div>
              </div>
            </div>
          </AnimatedContent>
          <AnimatedContent
            distance={150}
            direction="vertical"
            reverse={false}
            duration={1.2}
            ease="bounce.out"
            initialOpacity={0.2}
            animateOpacity
            scale={1.1}
            threshold={0.1}
          >
            <div className='text-center my-2.5 w-screen text-2xl font-bold' id='project'>
              参与项目
            </div>
            <AnimatedTestimonials testimonials={testimonials} />
          </AnimatedContent>
         </div>
      </div>
    )
  }
  export default Home
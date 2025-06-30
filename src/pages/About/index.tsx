import ProfileCard from '../../components/ProfileCard';
const About = () => {
  return(
    <div className='revealFx'>
      <div className="max-screen">
        <div className=''>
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
      </div>
    </div>
  )
}
export default About
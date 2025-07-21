import MagicBento from '../../components/MagicBento';
const Blog = () => {
    return (
        <div className='revealFx'>
            <div className='max-screen'>
                <MagicBento 
                    textAutoHide={true}
                    enableStars={true}
                    enableSpotlight={true}
                    enableBorderGlow={true}
                    enableTilt={true}
                    enableMagnetism={true}
                    clickEffect={true}
                    spotlightRadius={300}
                    particleCount={12}
                    glowColor="132, 0, 255"
                />
            </div>
            
        </div>
    )
}
export default Blog
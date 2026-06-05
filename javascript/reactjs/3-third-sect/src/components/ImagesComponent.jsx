import HeroImg from '@/assets/hero.png'

const ImagesComponent = () => {
  return (
    <>
      <div>
        {/* img from public */}
        <img src="/hero2.png" alt="hero" />
      </div>
      <div>
        {/* img from assets (internal loading) */}
        <img src={HeroImg} alt="internal_hero" />
      </div>
    </>
  )
}

export default ImagesComponent
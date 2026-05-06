import React from "react"
import { useKeenSlider } from "keen-slider/react"
import "keen-slider/keen-slider.min.css"
import "./App.css"

export default () => {
  const [sliderRef] = useKeenSlider({
    slides: {
      perView: 2,
    },
  })

  return (
    <div ref={sliderRef} className="keen-slider">
      <div className="keen-slider__slide number-slide1"><img src="https://i.pinimg.com/736x/b4/28/be/b428be0d48f3ebf0f1a30d2293cae6b6.jpg" alt="" /></div>
      <div className="keen-slider__slide number-slide2"><img src="https://i.pinimg.com/736x/83/33/be/8333beeaed9ab42f0fc590e26f2b6986.jpg" alt="" /></div>
      <div className="keen-slider__slide number-slide3"><img src="https://i.pinimg.com/1200x/2c/3b/53/2c3b53a7218c9127325d75ba1d48fa7f.jpg" alt="" /></div>
      <div className="keen-slider__slide number-slide4"><img src="https://i.pinimg.com/736x/3d/2c/64/3d2c64ed52ed0a898f787ece8548f502.jpg" alt="" /></div>
      <div className="keen-slider__slide number-slide5"><img src="https://i.pinimg.com/736x/42/a2/04/42a2049cd8aa2ff665cdca4d12f813b1.jpg" alt="" /></div>
      <div className="keen-slider__slide number-slide6"><img src="https://i.pinimg.com/1200x/8e/be/a9/8ebea98416b0a4be2517aba8063df4cc.jpg" alt="" /></div>
    </div>
  )
}

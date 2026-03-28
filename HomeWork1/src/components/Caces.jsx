import Img1 from '../assets/img.png'
import Img2 from '../assets/img2.png'
import Img3 from '../assets/img3.png'

export default function Caces() {
  return (
    <section>
    <h1 className="text-center text-[48px] mt-6">Для любых событий и дорогих вам людей</h1>
    <div className="mt-9 flex justify-center gap-5">
      <div className="border-2 border-gray-100 box h-125 rounded-lg w-85">
      <img src={Img1} alt="#" className="mb-8" />
      <div className="w-61.75 h-25 ml-9">
        <h2 className="font-bold text-[22px] mb-2">Кремовый замок</h2>
        <p className='font-light'>Нежный крем любого цвета <br /> на выбор, вафельная основа</p>
      </div>
      <div className="w-40.75 h-29.25 ml-9 mt-4">
        <h2 className="text-[20px] mb-4">150 ₽/шт.</h2>
        <button className="w-37.75 h-14.25 bg-amber-300 text-black">Заказать</button>
      </div>
      </div>
      
      <div className="border-2 border-gray-100 box h-125 rounded-lg w-85">
      <img src={Img2} alt="#" className="mb-8"  />
      <div className="w-61.75 h-25 ml-9">
        <h2  className="font-bold text-[22px] mb-2">Малиновый рай</h2>
        <p className='font-light'>Воздушный крем, темная основа и ягода малины</p>
      </div>
      <div className="w-40.75 h-29.25 ml-9 mt-4">
        <h2 className="text-[20px] mb-4">150 ₽/шт.</h2>
        <button className="w-37.75 h-14.25 bg-amber-300 text-black">Заказать</button>
      </div>
      </div>

      <div className="border-2 border-gray-100 box h-125 rounded-lg w-85">
      <img src={Img3} alt="#" className="mb-8" />
      <div className="w-61.75 h-25 ml-9">
        <h2 className="font-bold text-[22px] mb-2">Фейерверк</h2>
        <p className='font-light'>Разноцветные крем, с бисквитной основой</p>
      </div>
      <div className="w-40.75 h-29.25 ml-9 mt-4">
        <h2 className="text-[20px] mb-4">150 ₽/шт.</h2>
        <button className="w-37.75 h-14.25 bg-amber-300 text-black">Заказать</button>
      </div>
      </div>

    </div>
    </section>
    
  )
}

import '../App.css';
import bg from '../assets/backGround.webp';
export default function BgWeather(){
    return(
        <>
            <section className='w-full h-screen fixed top-0 -z-10'>
                <img src={bg} alt="webp" className='w-full h-screen' />
                <div className='bg-black/70 w-full h-screen absolute top-0'></div>
            </section>
        </>
    )
}

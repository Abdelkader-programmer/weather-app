import '../App.css';
import CloudAndSun from '../assets/cloudAndSun.webp';
import SunnyIcon from '@mui/icons-material/Sunny';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';

export default function RightSide(){
    return(
        <>
            <aside className='w-full p-2'>
                <div className='w-full'>
                    <img src={CloudAndSun} alt="webp" className='w-[35%] m-auto animate'/>
                </div>
                <div className='w-full text-center m-auto text-white text-1xl font'>
                    <ul>
                        <li className='mt-3'><SunnyIcon className='text-yellow-400' />  Real-time weather data updates.</li>
                        <li className='mt-3'><SunnyIcon className='text-yellow-400' />  Location-based weather forecast.</li>
                        <li className='mt-3'><SunnyIcon className='text-yellow-400' />  Hourly and daily predictions.</li>
                        <li className='mt-3'><SunnyIcon className='text-yellow-400' />  Weather alerts notifications.</li>
                        <li className='mt-3'><SunnyIcon className='text-yellow-400' />  Fully responsive design.</li>
                    </ul>
                </div>
                <div className='w-[95%] m-auto mt-5 flex justify-between'>
                    <p className='text-1xl font text-white'>Weather App</p>
                    <div><ThunderstormIcon  sx={{width: '30px' , height : '30px' , color: 'blue'}} /></div>
                </div>
            </aside>
        </>
    );
};
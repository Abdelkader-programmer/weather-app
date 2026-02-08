import '../App.css';
import Typography from '@mui/material/Typography';
import Cloud from '../assets/cloud.webp';
import sunny from '../assets/sunny.webp';
import windy from '../assets/windy.webp';
import rainy from '../assets/rain.webp';
import { useEffect , useState } from 'react';
import axios from 'axios';
import moment from 'moment';
import 'moment/locale/ar';
import { useTranslation } from 'react-i18next';
import '../i18n';

// disconnect
let cancelAxios = null ;


export default function LeftSide(){
    const { t, i18n } = useTranslation();
    // DateAndTime
    const [DateAndTime] = useState({
        day : moment().format('ll'),
        time : moment().format('LTS')
    });
    // temp
    const [temp , setTemp] = useState(null);
    // icon
    const [icon , setIcon] = useState(null);
    // max
    const [maxTemp , setMaxTemp] = useState(null);
    // min
    const [minTemp , setMinTemp] = useState(null);
    // description
    const [description , setDescription] = useState(null);

    useEffect(()=>{
        i18n.changeLanguage('en');
    }, [])

    useEffect(()=>{
        // Make a request for a user with a given ID
        axios.get('https://api.openweathermap.org/data/2.5/weather?lat=30.033333&lon=31.233334&appid=a6fa5f04dc6e5db3976f6e1c1b4618ab',
            {
                cancelToken : new axios.CancelToken((cancel)=>{
                    cancelAxios = cancel;
                })
            }
        )
        .then(function (response) {
            // handle success
            // temp
            const responseTemp = Math.round(response.data.main.temp - 272.15);
            setTemp(responseTemp);
            // icon
            const iconCode = response.data.weather[0].icon;
            setIcon(`https://openweathermap.org/img/wn/${iconCode}@2x.png`);
            // max
            const MaxTemp = Math.round(response.data.main.temp_max - 272.15);
            setMaxTemp(MaxTemp);
            // min
            const MinTemp = Math.round(response.data.main.temp_min - 272.15);
            setMinTemp(MinTemp);
            // description
            const description = response.data.weather[0].description;
            setDescription(description);
        })
        .catch(function (error) {
            // handle error
            console.log(error);
        });
        return()=>{
            cancelAxios()
        }
    } , []);

    return(
        <>
            <section className='w-full'>
                <div className='w-full flex justify-center gap-10 items-center mt-3 onPhone'>
                    <Typography variant="h4" gutterBottom className='text-white'>
                        {t('Egypt')}
                    </Typography>
                    <Typography variant="h6" gutterBottom className='text-white'>
                        {DateAndTime.day} -- {DateAndTime.time}
                    </Typography>
                </div>
                <hr className='w-[90%] m-auto mt-3 border-white' />
                <div className='w-[95%] m-auto mt-3 grid lg:grid-cols-2 md:grid-cols-2 sm:grid-cols-1'>
                    <div className='w-full flex justify-center'>
                        <img src={Cloud} alt="webp" className='w-[90%] m-auto' />
                    </div>
                    <div className='p-4'>
                        <div className='flex justify-end gap-5 items-center mt-5 onPhoneMar'>
                            <img src={icon} alt="webp" className='w-10 h-10' />
                            <Typography variant="h2" gutterBottom className='text-white'>
                                {temp}
                            </Typography>
                        </div>
                        <div className='w-full text-right'>
                            <Typography variant="h5" gutterBottom className='text-white'>
                                {description}
                            </Typography>
                        </div>
                        <div className='flex justify-between mt-5'>
                            <Typography variant="h6" gutterBottom className='text-white'>
                                {t('Max')} : {maxTemp}
                            </Typography>
                            <Typography variant="h6" gutterBottom className='text-white'>
                                |
                            </Typography>
                            <Typography variant="h6" gutterBottom className='text-white'>
                                {t('Min')} : {minTemp}
                            </Typography>
                        </div>
                    </div>
                </div>
                <div className='w-[90%] m-auto flex justify-between'>
                    <div className='w-full'><img src={sunny} alt="webp" className='w-[45%] m-auto' /></div>
                    <div className='w-full'><img src={rainy} alt="webp" className='w-[45%] m-auto' /></div>
                    <div className='w-full'><img src={windy} alt="webp" className='w-[45%] m-auto' /></div>
                </div>
            </section>
        </>
    )
}
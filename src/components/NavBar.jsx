import '../App.css';
import brand from '../assets/brand.webp';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

export default function NavBar(){

    const [language , setLanguage] = useState('');
    const { i18n } = useTranslation();

    return(
        <>
            <header className='w-[90%] m-auto phoneWidth'>
                <nav className='w-full p-1 px-4 rounded-lg bg-white/50 grid lg:grid-cols-2 md:grid-cols-2 sm:grid-cols-1'>
                    <div className='w-full flex justify-between items-center'>
                        <div className='flex gap-2 items-center'>
                            <img src={brand} alt="webp" className='w-14 h-14'/>
                            <h1 className='text-2xl font font-bold textPhone'>Weather</h1>
                        </div>
                        <div>
                            <select id=""
                            value={language}
                            onChange={(event) =>{
                                const lang = event.target.value;
                                setLanguage(lang);
                                if(lang === 'English') {
                                    i18n.changeLanguage('en');
                                    localStorage.setItem('language', 'en');
                                }
                                if(lang === 'عربي') {
                                    i18n.changeLanguage('ar');
                                    localStorage.setItem('language', 'ar');
                                }
                            }}
                            className='p-2 font border-2 border-black rounded-sm font-bold outline-none textPhone'>
                                <option value="" className='textPhone'>Language</option>
                                <option value="English" className='textPhone'>English</option>
                                <option value="عربي" className='textPhone'>عربي</option>
                            </select>
                        </div>
                    </div>
                    <div className='w-full flex justify-center items-center'>
                        <input type="search" placeholder='Search 🔎︎'  id="" className='w-[90%] border-2 border-black text-center p-2 outline-none rounded-lg font' />
                    </div>
                </nav>
            </header>
        </>
    )
}
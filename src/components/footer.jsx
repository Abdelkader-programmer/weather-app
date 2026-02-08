import '../App.css';
import developer from '../assets/developer.webp';
import myLogo from '../assets/myLogo.webp';
import FacebookIcon from '@mui/icons-material/Facebook';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';

export default function Footer(){
    return(
        <>
            <header className='w-[90%] m-auto phoneWidth mt-6'>
                <nav className='w-full p-1 px-4 rounded-lg bg-white/50 grid lg:grid-cols-2 md:grid-cols-2 sm:grid-cols-1'>
                    <div className='w-full flex justify-between items-center'>
                        <div className='flex gap-2 items-center'>
                            <img src={developer} alt="webp" className='w-14 h-14'/>
                            <h1 className='text-2xl font font-semibold textPhone'>Front End : Abdelkader Mahmoud</h1>
                            <img src={myLogo} alt="webp" className='w-8 h-8 rounded-full border-2 border-black'/>
                        </div>
                    </div>
                    <div className='w-[90%] m-auto'>
                        <ul className='w-full flex justify-between'>
                            <li><a href="https://www.facebook.com/share/16fv1Xr1uu/" target="_blank" rel="noopener noreferrer" title='Facebook'><FacebookIcon sx={{width: '45px' , height :'45px'}} /></a></li>
                            <li><a href="https://github.com/Abdelkader-programmer" target="_blank" rel="noopener noreferrer" title='GitHub'><GitHubIcon sx={{width: '45px' , height :'45px'}} /></a></li>
                            <li><a href="https://www.linkedin.com/in/abdelkader-mahmoud/" target="_blank" rel="noopener noreferrer" title='LinkedIn'><LinkedInIcon sx={{width: '45px' , height :'45px'}} /></a></li>
                        </ul>
                    </div>
                </nav>
            </header>
        </>
    )
}
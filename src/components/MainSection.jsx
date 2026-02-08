import '../App.css';
import RightSide from './RightSide'
import LeftSide from './LeftSide'
export default function MainSection(){
    return(
        <>
            <section className='w-[90%] m-auto phoneWidth'>
                <div className='w-full grid lg:grid-cols-2 md:grid-cols-2 sm:grid-cols-2 gap-2'>
                    <div className='w-full bg-black/60 rounded-lg p-4'>
                        {/* left side component here */}
                        <LeftSide />
                    </div>
                    <div className='w-full bg-black/60 rounded-lg p-4 hide'>
                        {/* right side component here */}
                        <RightSide />
                    </div>
                </div>
            </section>
        </>
    );
};
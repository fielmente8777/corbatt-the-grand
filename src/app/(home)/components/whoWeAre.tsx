import { SectionWithContainer } from '@/components/sectionComponants'
import Link from 'next/link'
import { contact } from "@/utils/constent";
import { ArrowIcon } from '@/components/navbar/NavBar';
import { FillCallIcon } from '@/utils/icons';
const WhoWeAre = () => {
    return (
        <SectionWithContainer sectionClassName="">
            <div className='flex flex-col gap-4 items-center max-w-5xl mx-auto'>
                <h1 className='text-secondary font-bold text-3xl md:text-4xl uppercase'>Who we are</h1>
                <p className='text-center'>
                    Nestled in the foothills of Kumaon, Corbett The Grand draws inspiration from the scale and spirit of Corbett National Park. Founded in 2016, our resort reflects a deep respect for the region’s culture, landscape, and ecological heritage.
                </p>
                <p className='text-center'>
                    Set across 20+ acres of landscaped gardens, paddy fields, and mango and lychee orchards, the resort offers over 150 plush cottages and rooms—where understated luxury meets nature, purpose, and timeless serenity.

                </p>
                <Link
                    target="_blank"
                    rel="noopener noreferrer"
                    href={`tel:${contact}`}
                    className="w-fit bg-primary border-2 border-secondary flex items-center gap-2 text-secondary text-lg md:px-8 md:py-3 p-4 transition-all duration-300 ease-in-out hover:scale-95 rounded-full hover:shadow-lg"
                >
                    <span className="max-md:hidden font-bold">Inquire Now</span>
                    {/* <IoCall size={25} /> */}
                    <span className="max-md:hidden">
                        <ArrowIcon />
                    </span>
                    <span className="md:hidden">
                        <FillCallIcon />
                    </span>
                </Link>
            </div>

        </SectionWithContainer>
    )
}

export default WhoWeAre
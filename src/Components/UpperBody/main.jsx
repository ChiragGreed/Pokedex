import Header from "./Header"
import Light_divs from "./Light_divs"
import Screen from "./Screen"
import Footer from "./Footer"

const UpperBody = ({ Pokemon, Cries, image, Id, Name, Types, Height, Weight,screen_status }) => {
    return (
        <div className='bg-[#cdcdcd] px-5 py-4 relative rounded-2xl flex flex-col min-w-70 items-center'>
            <Header/>
            <Light_divs />
            <Screen Pokemon={Pokemon} Cries={Cries} image={image} Id={Id} Name={Name} Types={Types} Height={Height} Weight={Weight} screen_status={screen_status} />
            <Footer />
        </div>
    )
}

export default UpperBody

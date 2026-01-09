const Screen = ({ Pokemon, Cries, image, Id, Name, Types, Height, Weight,screen_status }) => {
    return (
        <>
            <div className='w-full relative '>
                <div className='absolute bg-black top-0 bottom-0 left-0 right-0' style={{ display: screen_status }}></div>
                <audio autoPlay src={Cries}></audio>
                <div className='bg-[#1f4253] w-full flex justify-center -mb-1 border-b-2 border-white rounded-t-xl'>
                    <img className="pokemon h-50 text-3xl text-white" src={image} />
                </div>

                <div className='p-4 w-full bg-black rounded-b-2xl font-[Pixelify]'>
                    <h3 className='text-blue-600 text-2xl'>Id: <span className='text-orange-600'>{Id}</span></h3>
                    <h3 className='text-blue-600 text-2xl'>Name: <span className='text-orange-600 capitalize'>{Name}</span></h3>
                    <h3 className='text-blue-600 text-2xl'>Type: <span className={`text-orange-600 capitalize`}>{(Types.join(", "))}</span></h3>
                    <h3 className='text-blue-600 text-2xl'>Height: <span className='text-orange-600'>{Height}</span></h3>
                    <h3 className='text-blue-600 text-2xl'>Weight: <span className='text-orange-600'>{Weight}</span></h3>
                </div>
            </div>
        </>
    )
}

export default Screen

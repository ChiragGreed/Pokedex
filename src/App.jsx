import axios from 'axios';
import { useEffect, useState } from 'react';
const App = () => {

  const [image, setimage] = useState(".");
  const [Cries, setCries] = useState(".");
  const [Name, setName] = useState("");
  const [Types, setTypes] = useState([]);
  const [Id, setId] = useState(null);
  const [Height, setHeight] = useState("");
  const [Weight, setWeight] = useState("");


  async function Pokedex() {
    var pokemon_dets = await axios(`https://pokeapi.co/api/v2/pokemon/${Pokemon}`);
    setimage(pokemon_dets.data.sprites.front_default);
    setCries(pokemon_dets.data.cries.latest);
    setName(pokemon_dets.data.name);
    setTypes(pokemon_dets.data.types.map(ele => ele.type.name));
    setId("# "+pokemon_dets.data.id);
    setHeight(pokemon_dets.data.height);
    setWeight(pokemon_dets.data.weight);
    console.log(pokemon_dets);
  }

  const [Pokemon, setPokemon] = useState("");

  function submithandler(e) {
    e.preventDefault();
    Pokedex();
    console.log("submitted");
  }

  function changePokemon(elem) {
    setPokemon(elem);
  }

  return (
    <>
      <div className='w-full h-full gap-10 p-4 flex items-center justify-center flex-col bg-red-700 shadow-black rounded-2xl border-2'>

        <div className='bg-[#cdcdcd] px-5 py-4 rounded-2xl flex flex-col overflow-hidden min-w-70 items-center'>
          <div className='flex gap-10 mb-3'>
            <div className='bg-red-600 border-black border-2 h-3 w-3 rounded-full'></div>
            <div className='bg-red-600 border-black border-2 h-3 w-3 rounded-full'></div>
          </div>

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
          <div className='flex w-full justify-between mt-3'>
            <div className='bg-red-600 border-black border-3 h-5 w-5 rounded-full'></div>
            <div className=''>
              <div className='bg-black mb-1 h-0.5 w-9 rounded-full'></div>
              <div className='bg-black mb-1 h-0.5 w-9 rounded-full'></div>
              <div className='bg-black mb-1 h-0.5 w-9 rounded-full'></div>
              <div className='bg-black mb-1 h-0.5 w-9 rounded-full'></div>
            </div>
          </div>

        </div>

        <div className='flex gap-40 w-full'>

          <form
            onSubmit={(e) => { submithandler(e) }}
            className="flex flex-col items-center justify-center gap-4">

            <input onChange={(e) => { changePokemon(e.target.value) }}
              className="px-5 py-2 w-30 text-md bg-green-400 rounded-xl"
              type="text"
              value={Pokemon}
              placeholder='Enter Pokemon' />
          </form>

          <div className='w-10 h-25 -translate-x-8 rounded-sm relative bg-black'>
            <div className='w-25 h-10 absolute rounded-sm top-[30%] right-[-75%] bg-black'></div>
          </div>

        </div>



      </div>
    </>
  )
}

export default App

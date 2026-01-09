import axios from 'axios';
import { useEffect, useState } from 'react';
import UpperBody from './Components/UpperBody/main.jsx';
import Controller_keys from './Components/LowerBody/main.jsx';
const App = () => {

  const [Pokemon, setPokemon] = useState("");
  const [image, setimage] = useState(".");
  const [Cries, setCries] = useState(".");
  const [Name, setName] = useState("");
  const [Types, setTypes] = useState([]);
  const [Id, setId] = useState(null);
  const [Height, setHeight] = useState("");
  const [Weight, setWeight] = useState("");

  const [screen_status, setScreen_status] = useState("block");
  async function Pokedex() {
    var pokemon_dets = await axios(`https://pokeapi.co/api/v2/pokemon/${Pokemon}`);
    setimage(pokemon_dets.data.sprites.front_default);
    setCries(pokemon_dets.data.cries.latest);
    setName(pokemon_dets.data.name);
    setTypes(pokemon_dets.data.types.map(ele => ele.type.name));
    setId("# " + pokemon_dets.data.id);
    setHeight(pokemon_dets.data.height);
    setWeight(pokemon_dets.data.weight);
    console.log(pokemon_dets);

  }


  function submithandler(e) {
    e.preventDefault();
    setScreen_status("none");
    Pokedex();
  }

  function changePokemon(elem) {
    setPokemon(elem);
  }

  return (
    <>
      <div className='w-full h-full gap-10 p-4 flex items-center justify-center flex-col bg-red-700 shadow-black rounded-2xl border-2'>

        <UpperBody Pokemon={Pokemon} Cries={Cries} image={image} Id={Id} Name={Name} Types={Types} Height={Height} Weight={Weight} screen_status={screen_status} />

        <div className='flex gap-40 w-full'>
          
          <form
            onSubmit={(e) => { submithandler(e) }}
            className="flex flex-col items-center justify-center gap-4">

            <input onChange={(e) => { changePokemon(e.target.value) }}
              className="px-5 py-2 w-30 text-lg bg-green-400 rounded-xl"
              type="text"
              value={Pokemon}
              placeholder='Enter Pokemon' />
          </form>

          <Controller_keys/>

        </div>

      </div>
    </>
  )
}

export default App

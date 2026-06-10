import { WavesContext } from '../context/WavesContext';
import { useContext } from 'react';
import WaveList  from '../components/WaveList';

const Waves = () => {

  const { waves } = useContext(WavesContext);

  return  (
    <div className="waves-container">
      <h3>List Waves</h3>
      <WaveList waves={waves} />
    </div>
  )
}

export default Waves;

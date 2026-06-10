import { useState, useEffect } from "react";
import Button from '@mui/material/Button';
import { getClients } from '../mock/clients';
import SelectionServer from "../components/SelectionServer";
import SelectionClient from "../components/SelectionClient";  
import WaveServers from "../components/WaveServers";
import { useContext } from 'react';
import { WavesContext } from '../context/WavesContext';
import { Navigate } from "react-router-dom";

const Wave = () => {

  const { addWave } = useContext(WavesContext);

  const [exit, setExit] = useState(false);

  // name wave
  const [nameWave, setNameWave] =  useState("");

  // client selector
  const [clients, setClients] = useState([]);
  const [clientSelected, setClientSelected] = useState(null);

  // server selector
  const [servers, setServers] = useState([]);
  const [serversSelected, setServersSelected] = useState([]);

  // list of servers added to the wave
  const [serversList, setServersList] = useState([]);

  // get clients from mock
  useEffect(() => {
    const clientsList = getClients();
    setClients(clientsList);
  }, []);

  // handle change name wave
  const handleChangeNameWave = (e) => { 
    setNameWave(e.target.value);
  } 

  // handle change client
  const handleChangeClient = (newValue) => {
    setClientSelected(newValue);
    setServersSelected([]);
  }

  const handleAddServers = () => {
    const serversListAux = serversList;
    serversSelected.map(server => {
      serversListAux.push(server);
    });
    setServersList(serversListAux);
    setServersSelected([]);
  }

  const handleDeleteServerList = (id) => {
    const serversListAux = serversList.filter(server => server.id !== id);
    setServersList(serversListAux); 
  }

  const handleCreateWave = () => {

    const wave = {
      id: Math.floor(Math.random() * 1000),
      name: nameWave,
      clientName: clientSelected.name,
      clientCodcli: clientSelected.codcli,
      servers: serversList
    }
    addWave(wave);
    setExit(true);
  }
  
  const handleCancel = () => {
    setExit(true);
  }
  
  return (
    <>
        {exit ? (
          <Navigate to="/waves" />
        ) : (
          <div className="wave-container">

            <h3>New Wave</h3>

            <div>
              <label htmlFor="wave_name">Name</label>
              <input id="wave_name" type="text"  value={nameWave} onChange={handleChangeNameWave}/>
            </div>  

            <div className="wave-selector-client">
              <SelectionClient 
                clients={clients} 
                clientSelected={clientSelected} 
                handleChangeClient={handleChangeClient}
              />
            </div>

            <div className="wave-selector-server">

              <SelectionServer 
                client={clientSelected}
                servers={servers}
                setServers={setServers}
                serversSelected={serversSelected}
                setServersSelected={setServersSelected}
              />

              <Button sx={{height: 30}} className="button-add-server" onClick={handleAddServers}>Add</Button>

            </div> 

            <div className="wave-list-servers">
              <WaveServers servers={serversList} deleteServer={handleDeleteServerList}/>
            </div>
            
            <div className="wave-buttons-actions">
            <Button sx={{height: 30}} className="button-add-server" onClick={handleCancel}>Cancel</Button>
            <Button sx={{height: 30}} className="button-add-server" onClick={handleCreateWave}>Create</Button>
            </div>

          </div>

        )}
    </>
  );

}

export default Wave;

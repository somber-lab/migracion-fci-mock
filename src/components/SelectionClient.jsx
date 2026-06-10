import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';

const SelectionClient = ({clients, clientSelected, handleChangeClient}) => {

  const handleSelect = (event, newValue) => {
    handleChangeClient(newValue);
  }

  return  (
    clients && 
    <Autocomplete
    sx={{marginTop: 2}}
      id="sel_client"
      options={clients}
      value={clientSelected}
      onChange={handleSelect}
      getOptionLabel={(option) => option.name}  
    
      renderInput={(params) => (
        <TextField
          {...params}
          variant="standard"
          label="Client"
          placeholder="Find client..."
        />
      )}
    />
  )
}

export default SelectionClient;

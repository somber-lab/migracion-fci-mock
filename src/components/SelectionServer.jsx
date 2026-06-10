import Autocomplete from '@mui/material/Autocomplete';
import TextField from '@mui/material/TextField';
import Checkbox from '@mui/material/Checkbox';
import CheckBoxOutlineBlankIcon from '@mui/icons-material/CheckBoxOutlineBlank';
import CheckBoxIcon from '@mui/icons-material/CheckBox';
import { findServers } from '../mock/servers';

const icon = <CheckBoxOutlineBlankIcon fontSize="small" />;
const checkedIcon = <CheckBoxIcon fontSize="small" />;

const SelectionServer = ({client, servers, setServers, serversSelected, setServersSelected}) => {

  const handleSearch = (e) => {
    if (e.target.value.length < 1 ){
      setServers([]);
    } else {
      const value = e.target.value;
      const servers = findServers(value, client.codcli);
      setServers(servers);
    }
  };

  const handleSelect = (event, newValue) => {
    setServersSelected(newValue);
  }

  const clearList = (e) => {
    setServers([]);
  }

  const handleIsOptionEqualToValue = (option, value) => { 
    return option != null && value != null && option.id === value.id;
  }

  return  (

    servers && 
    <>
      <Autocomplete 
        sx={{ width: 800, marginTop: 2}}
        value={serversSelected}
        onChange={handleSelect}
        onClose={clearList}
        multiple
        id="sel_server"
        options={servers}
        getOptionLabel={(option) => option.name}

        disableCloseOnSelect
        isOptionEqualToValue={handleIsOptionEqualToValue}
        renderOption={(props, option, { selected }) => (
          <li {...props}>
            <Checkbox
              icon={icon}
              checkedIcon={checkedIcon}
              style={{ marginRight: 8 }}
              checked={selected}
            />
            {option.name + ' - ' + option.service + ' - ' + option.status}
          </li>
        )}

        renderInput={(params) => (
          <TextField
            {...params}
            variant="standard"
            label="Servers"
            placeholder="Find servers..."
            onChange={handleSearch}
          />
        )}
      />
    </>

  )
}

export default SelectionServer;

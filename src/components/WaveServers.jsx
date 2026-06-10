import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import DeleteIcon from '@mui/icons-material/Delete';
import IconButton from '@mui/material/IconButton';

const WaveServers = ({servers, deleteServer}) => {

  return  (
    <div className="wave-server-container">
      <TableContainer component={Paper}>
        <Table sx={{ minWidth: 300, marginTop: 2 }} aria-label="simple table">
          <TableHead>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell>Environment</TableCell>
              <TableCell>Service</TableCell>
              <TableCell>Status</TableCell>
              <TableCell />
            </TableRow>
          </TableHead>
          <TableBody>
            {servers.map((server) => (
              <TableRow
                key={server.id}
                sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
              >
                <TableCell component="th" scope="row">
                  {server.name}
                </TableCell>
                <TableCell>{server.environment}</TableCell>
                <TableCell>{server.service}</TableCell>
                <TableCell>{server.status}</TableCell>
                <TableCell>
                  <IconButton
                    size="small"
                    onClick={()=>deleteServer(server.id)}
                  >
                    <DeleteIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>  


    </div>
  )
}

export default WaveServers;

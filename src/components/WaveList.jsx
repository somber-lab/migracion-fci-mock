import { useState } from "react";
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import RunningWithErrorsIcon from '@mui/icons-material/RunningWithErrors';
import IconButton from '@mui/material/IconButton';
import Collapse from '@mui/material/Collapse';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';


const WaveList = ({waves}) => {

  const Row = ({wave}) => {

    const [open, setOpen] = useState(false);

    return (
      <>
        <TableRow sx={{ '& > *': { borderBottom: 'unset' } }}>
          <TableCell>
            <IconButton
              aria-label="expand row"
              size="small"
              onClick={() => setOpen(!open)}
            >
              {open ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
            </IconButton>
          </TableCell>          
          <TableCell component="th" scope="row">
            {wave.name}
          </TableCell>
          <TableCell>{wave.clientName}</TableCell>
          <TableCell>
            <IconButton
              size="small"
              onClick={()=>console.log(`Execute ${wave.name}`)}
            >
              <RunningWithErrorsIcon />
            </IconButton>
          </TableCell>
        </TableRow>      

        <TableRow>
          <TableCell style={{ paddingBottom: 0, paddingTop: 0 }} colSpan={6}>
            <Collapse in={open} timeout="auto" unmountOnExit>
              <Box sx={{ margin: 1 }}>
                <Typography variant="h6" gutterBottom component="div">
                  Servers
                </Typography>
                <Table size="small" aria-label="purchases">
                  <TableHead>
                    <TableRow>
                      <TableCell>Name</TableCell>
                      <TableCell>Service</TableCell>
                      <TableCell>Environment</TableCell>
                      <TableCell>Status</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {wave.servers.map((server) => (
                      <TableRow key={server.id}>
                        <TableCell component="th" scope="row">
                          {server.name}
                        </TableCell>
                        <TableCell>{server.service}</TableCell>
                        <TableCell>{server.environment}</TableCell>
                        <TableCell>{server.status}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Box>
            </Collapse>
          </TableCell>
        </TableRow>
      </>
    )   
  }

  return  (
    <div className="wave-list-container">
      <TableContainer component={Paper}>
        <Table sx={{ minWidth: 300, marginTop: 2 }} aria-label="collapsible table">
          <TableHead>
            <TableRow>
              <TableCell />
              <TableCell>Name</TableCell>
              <TableCell>Client</TableCell>
              <TableCell />
            </TableRow>
          </TableHead>
          <TableBody>
            {waves.map((wave) => (
              <Row key={wave.id} wave={wave} />
            ))}
          </TableBody>
        </Table>
      </TableContainer>  


    </div>
  )
}

export default WaveList;

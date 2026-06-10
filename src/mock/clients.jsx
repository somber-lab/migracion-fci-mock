export const getClients = ()=>[
  { id: 1, name: "Client 1", codcli: "ABC" },
  { id: 2, name: "Client 2", codcli: "DEF" },
  { id: 3, name: "Client 3", codcli: "GHI" },
  { id: 4, name: "Client 4", codcli: "JKL" },
  { id: 5, name: "Client 5", codcli: "MNO" },
  { id: 6, name: "Client 6", codcli: "PQR" },
  { id: 7, name: "Client 7", codcli: "STU" },
  { id: 8, name: "Client 8", codcli: "VWX" },
  { id: 9, name: "Client 9", codcli: "YZA" },
  { id: 10, name: "Client 10", codcli: "BCD" },
  { id: 11, name: "Client 11", codcli: "EFG" },
  { id: 12, name: "Client 12", codcli: "HIJ" },
  { id: 13, name: "Client 13", codcli: "KLM" },
  { id: 14, name: "Client 14", codcli: "NOP" },
];

export const getRandomClient = () => {
  const randomIndex = Math.floor(Math.random() * clients.length);
  return clients[randomIndex];
};


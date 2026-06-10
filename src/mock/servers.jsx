import { getRandomClient } from './clients';

const getRandomStatus = () => {
  const statuses = ['active', 'inactive', 'pending'];
  return statuses[Math.floor(Math.random() * statuses.length)];
};

const getRandoService = () => {
  const statuses = ['Service1', 'Service2', 'Service3', 'Service4', 'Service5', 'Service6', 'Service7', 'Service8', 'Service9', 'Service10'];
  return statuses[Math.floor(Math.random() * statuses.length)];
};

const getRandomEnvironment = () => {
  const environments = ['environment1', 'environment2', 'environment3', 'environment4', 'environment5', 'environment6', 'environment7', 'environment8', 'environment9', 'environment10'];
  return environments[Math.floor(Math.random() * environments.length)];
};




export const createServers = () => {
  const servers2 = [];
  for (let i = 0; i < 100; i++) {
    const server = {
      id: i,
      name: `server${i}`,
      service: getRandoService(),
      environment: getRandomEnvironment(),
      status: getRandomStatus(),
      codcli: getRandomClient().codcli
      
    };
    servers2.push(server);
  } 
  console.log(servers2);
}

export const findServers = (value, codcli) => {
  return servers.filter((s) => 
        s.name.toLowerCase().includes(value.toLowerCase()) 
        && s.codcli.toLowerCase().includes(codcli.toLowerCase())
    );  
};

const servers = [
    {
        "id": 0,
        "name": "server0",
        "service": "Service5",
        "environment": "environment1",
        "status": "inactive",
        "codcli": "PQR"
    },
    {
        "id": 1,
        "name": "server1",
        "service": "Service2",
        "environment": "environment7",
        "status": "pending",
        "codcli": "STU"
    },
    {
        "id": 2,
        "name": "server2",
        "service": "Service4",
        "environment": "environment1",
        "status": "inactive",
        "codcli": "KLM"
    },
    {
        "id": 3,
        "name": "server3",
        "service": "Service6",
        "environment": "environment10",
        "status": "pending",
        "codcli": "JKL"
    },
    {
        "id": 4,
        "name": "server4",
        "service": "Service2",
        "environment": "environment3",
        "status": "pending",
        "codcli": "GHI"
    },
    {
        "id": 5,
        "name": "server5",
        "service": "Service3",
        "environment": "environment8",
        "status": "inactive",
        "codcli": "ABC"
    },
    {
        "id": 6,
        "name": "server6",
        "service": "Service8",
        "environment": "environment7",
        "status": "pending",
        "codcli": "EFG"
    },
    {
        "id": 7,
        "name": "server7",
        "service": "Service1",
        "environment": "environment1",
        "status": "active",
        "codcli": "DEF"
    },
    {
        "id": 8,
        "name": "server8",
        "service": "Service3",
        "environment": "environment4",
        "status": "active",
        "codcli": "PQR"
    },
    {
        "id": 9,
        "name": "server9",
        "service": "Service9",
        "environment": "environment3",
        "status": "pending",
        "codcli": "GHI"
    },
    {
        "id": 10,
        "name": "server10",
        "service": "Service3",
        "environment": "environment4",
        "status": "pending",
        "codcli": "DEF"
    },
    {
        "id": 11,
        "name": "server11",
        "service": "Service9",
        "environment": "environment2",
        "status": "pending",
        "codcli": "JKL"
    },
    {
        "id": 12,
        "name": "server12",
        "service": "Service3",
        "environment": "environment1",
        "status": "pending",
        "codcli": "GHI"
    },
    {
        "id": 13,
        "name": "server13",
        "service": "Service4",
        "environment": "environment10",
        "status": "pending",
        "codcli": "STU"
    },
    {
        "id": 14,
        "name": "server14",
        "service": "Service2",
        "environment": "environment2",
        "status": "active",
        "codcli": "GHI"
    },
    {
        "id": 15,
        "name": "server15",
        "service": "Service10",
        "environment": "environment10",
        "status": "pending",
        "codcli": "DEF"
    },
    {
        "id": 16,
        "name": "server16",
        "service": "Service9",
        "environment": "environment1",
        "status": "active",
        "codcli": "VWX"
    },
    {
        "id": 17,
        "name": "server17",
        "service": "Service9",
        "environment": "environment2",
        "status": "pending",
        "codcli": "MNO"
    },
    {
        "id": 18,
        "name": "server18",
        "service": "Service8",
        "environment": "environment5",
        "status": "pending",
        "codcli": "EFG"
    },
    {
        "id": 19,
        "name": "server19",
        "service": "Service10",
        "environment": "environment9",
        "status": "active",
        "codcli": "DEF"
    },
    {
        "id": 20,
        "name": "server20",
        "service": "Service1",
        "environment": "environment9",
        "status": "inactive",
        "codcli": "YZA"
    },
    {
        "id": 21,
        "name": "server21",
        "service": "Service7",
        "environment": "environment5",
        "status": "inactive",
        "codcli": "DEF"
    },
    {
        "id": 22,
        "name": "server22",
        "service": "Service7",
        "environment": "environment9",
        "status": "inactive",
        "codcli": "HIJ"
    },
    {
        "id": 23,
        "name": "server23",
        "service": "Service2",
        "environment": "environment10",
        "status": "pending",
        "codcli": "BCD"
    },
    {
        "id": 24,
        "name": "server24",
        "service": "Service2",
        "environment": "environment7",
        "status": "active",
        "codcli": "MNO"
    },
    {
        "id": 25,
        "name": "server25",
        "service": "Service3",
        "environment": "environment1",
        "status": "inactive",
        "codcli": "BCD"
    },
    {
        "id": 26,
        "name": "server26",
        "service": "Service1",
        "environment": "environment6",
        "status": "pending",
        "codcli": "JKL"
    },
    {
        "id": 27,
        "name": "server27",
        "service": "Service8",
        "environment": "environment8",
        "status": "active",
        "codcli": "STU"
    },
    {
        "id": 28,
        "name": "server28",
        "service": "Service9",
        "environment": "environment1",
        "status": "pending",
        "codcli": "PQR"
    },
    {
        "id": 29,
        "name": "server29",
        "service": "Service9",
        "environment": "environment2",
        "status": "pending",
        "codcli": "DEF"
    },
    {
        "id": 30,
        "name": "server30",
        "service": "Service5",
        "environment": "environment6",
        "status": "pending",
        "codcli": "HIJ"
    },
    {
        "id": 31,
        "name": "server31",
        "service": "Service5",
        "environment": "environment4",
        "status": "active",
        "codcli": "GHI"
    },
    {
        "id": 32,
        "name": "server32",
        "service": "Service7",
        "environment": "environment10",
        "status": "active",
        "codcli": "DEF"
    },
    {
        "id": 33,
        "name": "server33",
        "service": "Service1",
        "environment": "environment6",
        "status": "active",
        "codcli": "ABC"
    },
    {
        "id": 34,
        "name": "server34",
        "service": "Service3",
        "environment": "environment2",
        "status": "active",
        "codcli": "JKL"
    },
    {
        "id": 35,
        "name": "server35",
        "service": "Service7",
        "environment": "environment8",
        "status": "inactive",
        "codcli": "YZA"
    },
    {
        "id": 36,
        "name": "server36",
        "service": "Service7",
        "environment": "environment9",
        "status": "active",
        "codcli": "VWX"
    },
    {
        "id": 37,
        "name": "server37",
        "service": "Service6",
        "environment": "environment4",
        "status": "pending",
        "codcli": "MNO"
    },
    {
        "id": 38,
        "name": "server38",
        "service": "Service5",
        "environment": "environment4",
        "status": "inactive",
        "codcli": "PQR"
    },
    {
        "id": 39,
        "name": "server39",
        "service": "Service2",
        "environment": "environment5",
        "status": "active",
        "codcli": "VWX"
    },
    {
        "id": 40,
        "name": "server40",
        "service": "Service3",
        "environment": "environment8",
        "status": "active",
        "codcli": "BCD"
    },
    {
        "id": 41,
        "name": "server41",
        "service": "Service2",
        "environment": "environment8",
        "status": "pending",
        "codcli": "STU"
    },
    {
        "id": 42,
        "name": "server42",
        "service": "Service2",
        "environment": "environment3",
        "status": "inactive",
        "codcli": "NOP"
    },
    {
        "id": 43,
        "name": "server43",
        "service": "Service9",
        "environment": "environment1",
        "status": "pending",
        "codcli": "VWX"
    },
    {
        "id": 44,
        "name": "server44",
        "service": "Service7",
        "environment": "environment6",
        "status": "pending",
        "codcli": "DEF"
    },
    {
        "id": 45,
        "name": "server45",
        "service": "Service9",
        "environment": "environment2",
        "status": "inactive",
        "codcli": "HIJ"
    },
    {
        "id": 46,
        "name": "server46",
        "service": "Service1",
        "environment": "environment10",
        "status": "active",
        "codcli": "YZA"
    },
    {
        "id": 47,
        "name": "server47",
        "service": "Service1",
        "environment": "environment8",
        "status": "pending",
        "codcli": "DEF"
    },
    {
        "id": 48,
        "name": "server48",
        "service": "Service8",
        "environment": "environment2",
        "status": "active",
        "codcli": "GHI"
    },
    {
        "id": 49,
        "name": "server49",
        "service": "Service2",
        "environment": "environment2",
        "status": "pending",
        "codcli": "KLM"
    },
    {
        "id": 50,
        "name": "server50",
        "service": "Service8",
        "environment": "environment6",
        "status": "pending",
        "codcli": "BCD"
    },
    {
        "id": 51,
        "name": "server51",
        "service": "Service4",
        "environment": "environment3",
        "status": "inactive",
        "codcli": "STU"
    },
    {
        "id": 52,
        "name": "server52",
        "service": "Service10",
        "environment": "environment2",
        "status": "active",
        "codcli": "VWX"
    },
    {
        "id": 53,
        "name": "server53",
        "service": "Service5",
        "environment": "environment10",
        "status": "inactive",
        "codcli": "STU"
    },
    {
        "id": 54,
        "name": "server54",
        "service": "Service8",
        "environment": "environment2",
        "status": "active",
        "codcli": "GHI"
    },
    {
        "id": 55,
        "name": "server55",
        "service": "Service1",
        "environment": "environment1",
        "status": "active",
        "codcli": "HIJ"
    },
    {
        "id": 56,
        "name": "server56",
        "service": "Service8",
        "environment": "environment1",
        "status": "active",
        "codcli": "PQR"
    },
    {
        "id": 57,
        "name": "server57",
        "service": "Service1",
        "environment": "environment10",
        "status": "active",
        "codcli": "STU"
    },
    {
        "id": 58,
        "name": "server58",
        "service": "Service9",
        "environment": "environment9",
        "status": "pending",
        "codcli": "PQR"
    },
    {
        "id": 59,
        "name": "server59",
        "service": "Service10",
        "environment": "environment10",
        "status": "active",
        "codcli": "STU"
    },
    {
        "id": 60,
        "name": "server60",
        "service": "Service4",
        "environment": "environment2",
        "status": "pending",
        "codcli": "ABC"
    },
    {
        "id": 61,
        "name": "server61",
        "service": "Service9",
        "environment": "environment4",
        "status": "inactive",
        "codcli": "GHI"
    },
    {
        "id": 62,
        "name": "server62",
        "service": "Service8",
        "environment": "environment9",
        "status": "pending",
        "codcli": "HIJ"
    },
    {
        "id": 63,
        "name": "server63",
        "service": "Service6",
        "environment": "environment7",
        "status": "active",
        "codcli": "NOP"
    },
    {
        "id": 64,
        "name": "server64",
        "service": "Service9",
        "environment": "environment9",
        "status": "inactive",
        "codcli": "BCD"
    },
    {
        "id": 65,
        "name": "server65",
        "service": "Service7",
        "environment": "environment7",
        "status": "active",
        "codcli": "HIJ"
    },
    {
        "id": 66,
        "name": "server66",
        "service": "Service4",
        "environment": "environment4",
        "status": "active",
        "codcli": "VWX"
    },
    {
        "id": 67,
        "name": "server67",
        "service": "Service2",
        "environment": "environment9",
        "status": "pending",
        "codcli": "BCD"
    },
    {
        "id": 68,
        "name": "server68",
        "service": "Service4",
        "environment": "environment8",
        "status": "active",
        "codcli": "HIJ"
    },
    {
        "id": 69,
        "name": "server69",
        "service": "Service7",
        "environment": "environment5",
        "status": "pending",
        "codcli": "HIJ"
    },
    {
        "id": 70,
        "name": "server70",
        "service": "Service3",
        "environment": "environment10",
        "status": "pending",
        "codcli": "BCD"
    },
    {
        "id": 71,
        "name": "server71",
        "service": "Service5",
        "environment": "environment8",
        "status": "inactive",
        "codcli": "BCD"
    },
    {
        "id": 72,
        "name": "server72",
        "service": "Service9",
        "environment": "environment6",
        "status": "inactive",
        "codcli": "JKL"
    },
    {
        "id": 73,
        "name": "server73",
        "service": "Service1",
        "environment": "environment5",
        "status": "pending",
        "codcli": "HIJ"
    },
    {
        "id": 74,
        "name": "server74",
        "service": "Service1",
        "environment": "environment1",
        "status": "inactive",
        "codcli": "YZA"
    },
    {
        "id": 75,
        "name": "server75",
        "service": "Service10",
        "environment": "environment1",
        "status": "pending",
        "codcli": "ABC"
    },
    {
        "id": 76,
        "name": "server76",
        "service": "Service6",
        "environment": "environment8",
        "status": "active",
        "codcli": "ABC"
    },
    {
        "id": 77,
        "name": "server77",
        "service": "Service1",
        "environment": "environment4",
        "status": "inactive",
        "codcli": "ABC"
    },
    {
        "id": 78,
        "name": "server78",
        "service": "Service6",
        "environment": "environment8",
        "status": "active",
        "codcli": "MNO"
    },
    {
        "id": 79,
        "name": "server79",
        "service": "Service1",
        "environment": "environment5",
        "status": "pending",
        "codcli": "JKL"
    },
    {
        "id": 80,
        "name": "server80",
        "service": "Service4",
        "environment": "environment3",
        "status": "inactive",
        "codcli": "JKL"
    },
    {
        "id": 81,
        "name": "server81",
        "service": "Service9",
        "environment": "environment8",
        "status": "inactive",
        "codcli": "GHI"
    },
    {
        "id": 82,
        "name": "server82",
        "service": "Service5",
        "environment": "environment6",
        "status": "pending",
        "codcli": "YZA"
    },
    {
        "id": 83,
        "name": "server83",
        "service": "Service7",
        "environment": "environment1",
        "status": "pending",
        "codcli": "DEF"
    },
    {
        "id": 84,
        "name": "server84",
        "service": "Service3",
        "environment": "environment4",
        "status": "inactive",
        "codcli": "DEF"
    },
    {
        "id": 85,
        "name": "server85",
        "service": "Service1",
        "environment": "environment1",
        "status": "inactive",
        "codcli": "KLM"
    },
    {
        "id": 86,
        "name": "server86",
        "service": "Service3",
        "environment": "environment2",
        "status": "pending",
        "codcli": "EFG"
    },
    {
        "id": 87,
        "name": "server87",
        "service": "Service9",
        "environment": "environment9",
        "status": "active",
        "codcli": "NOP"
    },
    {
        "id": 88,
        "name": "server88",
        "service": "Service2",
        "environment": "environment2",
        "status": "active",
        "codcli": "STU"
    },
    {
        "id": 89,
        "name": "server89",
        "service": "Service3",
        "environment": "environment3",
        "status": "active",
        "codcli": "MNO"
    },
    {
        "id": 90,
        "name": "server90",
        "service": "Service5",
        "environment": "environment10",
        "status": "pending",
        "codcli": "JKL"
    },
    {
        "id": 91,
        "name": "server91",
        "service": "Service1",
        "environment": "environment7",
        "status": "pending",
        "codcli": "PQR"
    },
    {
        "id": 92,
        "name": "server92",
        "service": "Service10",
        "environment": "environment5",
        "status": "inactive",
        "codcli": "YZA"
    },
    {
        "id": 93,
        "name": "server93",
        "service": "Service9",
        "environment": "environment8",
        "status": "active",
        "codcli": "HIJ"
    },
    {
        "id": 94,
        "name": "server94",
        "service": "Service1",
        "environment": "environment9",
        "status": "active",
        "codcli": "YZA"
    },
    {
        "id": 95,
        "name": "server95",
        "service": "Service7",
        "environment": "environment5",
        "status": "inactive",
        "codcli": "MNO"
    },
    {
        "id": 96,
        "name": "server96",
        "service": "Service4",
        "environment": "environment10",
        "status": "pending",
        "codcli": "JKL"
    },
    {
        "id": 97,
        "name": "server97",
        "service": "Service5",
        "environment": "environment10",
        "status": "inactive",
        "codcli": "MNO"
    },
    {
        "id": 98,
        "name": "server98",
        "service": "Service6",
        "environment": "environment6",
        "status": "active",
        "codcli": "NOP"
    },
    {
        "id": 99,
        "name": "server99",
        "service": "Service5",
        "environment": "environment9",
        "status": "pending",
        "codcli": "BCD"
    }
];





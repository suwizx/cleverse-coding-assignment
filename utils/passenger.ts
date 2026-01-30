export interface PassengerLog {
  passengerName: string,
  airport: string,
  timestamp: Date,
  type: "arrival" | "departure"
}

function findUniqePassenger(passengerLogs: PassengerLog[]): string[] {
  const uniqePassenger : string[] = [];
  passengerLogs.forEach((log) => {
    if (!uniqePassenger.includes(log.passengerName)) {
      uniqePassenger.push(log.passengerName);
    }
  });
  return uniqePassenger;
}

function formatRoot() {
  const passengerStatus = {};
  const passengers = findUniqePassenger();

  passengers.forEach((passenger) => {
    passengerStatus[passenger] = {
      departure: null,
      departureFrom: null,
      arrival: null,
      arrivalFrom: null,
    };
  });
  logs.forEach((log) => {
    if (log.type === "departure") {
      passengerStatus[log.passengerName].departure = log.timestamp;
      passengerStatus[log.passengerName].departureFrom = log.airport;
    } else if (log.type === "arrival") {
      passengerStatus[log.passengerName].arrival = log.timestamp;
      passengerStatus[log.passengerName].arrivalFrom = log.airport;
    }
  });

  return passengerStatus;
}

function findUniqeRoot() {
  const formatedRoot = formatRoot();
  const uniqueRoutes = [];
  const routeSet = new Set();

  Object.keys(formatedRoot).forEach((passenger) => {
    const status = formatedRoot[passenger];
    if (status.departureFrom && status.arrivalFrom) {
      const route = `${status.departureFrom}-${status.arrivalFrom}`;
      if (!routeSet.has(route)) {
        routeSet.add(route);
        uniqueRoutes.push({
          from: status.departureFrom,
          to: status.arrivalFrom,
          route: route,
          startTime: status.departure,
          endTime: status.arrival,
        });
      }
    }
  });

  return uniqueRoutes;
}

function calcTime() {
  const root = findUniqeRoot();
  root.forEach((route) => {
    if (route.startTime && route.endTime) {
      const timeDiff = route.endTime - route.startTime; // in seconds
      const hours = Math.floor(timeDiff / 3600);
      const minutes = Math.floor((timeDiff % 3600) / 60);
      const seconds = timeDiff % 60;

      console.log(
        `${route.from} to ${route.to} : ${hours} hour ${minutes} min ${seconds} sec`,
      );
    }
  });
}
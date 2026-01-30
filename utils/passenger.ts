export interface PassengerLog {
  passengerName: string,
  airport: string,
  timestamp: Date,
  type: "arrival" | "departure"
}

interface PassengerStatus {
  departure: Date | null;
  departureFrom: string | null;
  arrival: Date | null;
  arrivalFrom: string | null;
}

interface Route {
  from: string;
  to: string;
  route: string;
  startTime: Date | null;
  endTime: Date | null;
}

function findUniqePassenger(passengerLogs: PassengerLog[]): string[] {
  const uniqePassenger: string[] = [];
  passengerLogs.forEach((log) => {
    if (!uniqePassenger.includes(log.passengerName)) {
      uniqePassenger.push(log.passengerName);
    }
  });
  return uniqePassenger;
}

function formatRoot(passengerLogs: PassengerLog[]): Record<string, PassengerStatus> {
  const passengerStatus: Record<string, PassengerStatus> = {};
  const passengers = findUniqePassenger(passengerLogs);

  passengers.forEach((passenger) => {
    passengerStatus[passenger] = {
      departure: null,
      departureFrom: null,
      arrival: null,
      arrivalFrom: null,
    };
  });
  passengerLogs.forEach((log) => {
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

function findUniqeRoot(passengerLogs: PassengerLog[]): Route[] {
  const formatedRoot = formatRoot(passengerLogs);
  const uniqueRoutes: Route[] = [];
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

export function calcTime(passengerLogs: PassengerLog[]): void {
  const root = findUniqeRoot(passengerLogs);
  root.forEach((route) => {
    if (route.startTime && route.endTime) {
      const timeDiff = (route.endTime.getTime() - route.startTime.getTime()) / 1000;
      const hours = Math.floor(timeDiff / 3600);
      const minutes = Math.floor((timeDiff % 3600) / 60);
      const seconds = timeDiff % 60;

      console.log(
        `${route.from} to ${route.to} : ${hours} hour ${minutes} min ${seconds} sec`,
      );
    }
  });
}
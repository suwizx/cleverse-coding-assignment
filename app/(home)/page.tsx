"use client";

import { useCallback, useState, useEffect } from "react";
import Image from "next/image";
import styles from "./Home.module.css";
import { FlightLogService } from "../(flightlog)/fightlog.service";
import LogCard from "../(flightlog)/LogCard";
import LogForm from "../(flightlog)/LogForm";
import BoardingPassCard from "../(boardingpass)/BoardingPassCard";

const flightLogService = new FlightLogService();

export default function Home() {
  const [logs, setLogs] = useState([]);

  function findUniqePassenger() {
    const uniqePassenger = [];
    logs.forEach((log) => {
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

  const handleAddLog = useCallback(
    (log) => {
      console.log(log);

      // logs.push(log);
      setLogs((logs) => [...logs, log]);
    },
    [logs],
  );

  const fetch = async () => {
    const data = await flightLogService.getLogs();
    setLogs(data);
  };

  useEffect(() => {
    fetch();
  }, []);

  return (
    <div className={styles.container}>
      {/* {JSON.stringify(logs)} */}
      <main className={styles.main}>
        <h1 className={styles.title}>
          Welcome to <a href="https://nextjs.org">Next Airline!</a>
        </h1>
        <p className={styles.description}>
          Get started by editing{" "}
          <code className={styles.code}>app/(home)/page.tsx</code>
        </p>
        <div className={styles.card} style={{ margin: 16, width: "100%" }}>
          <h2>Flight Logs</h2>
          <LogCard style={{ width: "100%" }} data={logs}></LogCard>
        </div>
        <div className={styles.card} style={{ margin: 16, width: "100%" }}>
          <h2>Departure Logging</h2>
          <LogForm
            style={{ width: "100%" }}
            data={logs}
            type={"departure"}
            onSubmit={handleAddLog}
          ></LogForm>
        </div>
        <div className={styles.card} style={{ margin: 16, width: "100%" }}>
          <h2>Arrival Logging</h2>
          <LogForm
            style={{ width: "100%" }}
            data={logs}
            type={"arrival"}
            onSubmit={handleAddLog}
          ></LogForm>
        </div>
        <div>
          {JSON.stringify(logs)}
          <button onClick={calcTime}>Print avg time to console</button>
        </div>
        {/* Render boarding pass here */}
        {/* {logs.map((_, i) => (
           <BoardingPassCard key={i} /> 
         ))} */}
      </main>

      <footer className={styles.footer}>
        <a
          href="https://vercel.com?utm_source=create-next-app&utm_medium=default-template&utm_campaign=create-next-app"
          target="_blank"
          rel="noopener noreferrer"
        >
          Powered by{" "}
          <span className={styles.logo}>
            <Image src="/vercel.svg" alt="Vercel Logo" width={72} height={16} />
          </span>
        </a>
      </footer>
    </div>
  );
}

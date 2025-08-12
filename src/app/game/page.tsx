"use client"

import Image from "next/image";
import { useContext, useEffect, useState } from "react";

import { ClientSocket } from "@/server/client";
import { PlayerContext } from "@/lib/context";

function Tablet({i, handleClick}: { i: number, handleClick: () => void }) {
  const imgPath = i < 31 ? `0${i-21}` : `${i-21}`;

  return (
       <Image src={`/${imgPath}_tablets.png`} onClick={handleClick} alt="Tablets" fill className={`!relative object-cover !w-[15vw] !aspect-[1/2]` } />
  );
}

export default function GamePage() {
  const { playerName } = useContext(PlayerContext)

  const [players, setPlayers] = useState<string[]>([playerName ?? "null"])

  useEffect(() => {
    ClientSocket.emit("client:join-game", { playerName });

    ClientSocket.on("server:player-joined", ({ playerName, players }) => {
      setPlayers(players.map(player => player.name));
    })
    return () => {
      ClientSocket.off("server:player-joined");
    }
  }, [playerName, setPlayers]);

  function handleTabletClick(i: number) {
    ClientSocket.emit("client:tablet-clicked", { i });
  }


  return (
    <div>
      <div className="text-white">
        {players.map((player, index) => (
          <div key={index} className={player === playerName ? "text-green-500" : "text-white"}>
            {player}
          </div>
        ))}
      </div>
    <div className="flex flex-row">
      <Tablet i={21} handleClick={() => handleTabletClick(21)} />
      <Tablet i={22} handleClick={() => handleTabletClick(22)} />
      <Tablet i={23} handleClick={() => handleTabletClick(23)} />
    </div>
    </div>
  )
}
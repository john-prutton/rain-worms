"use client"

import { PlayerContext } from "@/lib/context";
import Link from "next/link";
import { useContext } from "react";

export default function Home() {
  const { playerName, setPlayerName } = useContext(PlayerContext);

  return ( 
    <div className="h-svh flex flex-col items-center justify-center gap-4">
      <input type="text" className="bg-white text-center w-[15ch]" value={playerName ?? ""} onChange={(e) => setPlayerName(e.target.value)} placeholder="Enter your name" />
      <Link href={"/game"} className="text-green-200">PLAY GAME</Link>
    </div>
  )
}

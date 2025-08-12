import {createContext} from "react"

export const PlayerContext = createContext({
  playerName: null as string | null,  
  setPlayerName: (name: string | null) => {}
})
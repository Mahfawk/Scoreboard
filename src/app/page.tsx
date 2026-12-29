"use client"

import {
  Card,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { columns, statistic } from "../components/column"
import { DataTable } from "../components/data-table"
import { Button } from "@/components/ui/button"
import { useState } from "react"

export default function Home() {
  const [scoreA, setScoreA] = useState(0)
  const [scoreB, setScoreB] = useState(0)

  // Les deux équipes commencent sans aucun joueur.
  const [dataA, setDataA] = useState<statistic[]>([])
  const [dataB, setDataB] = useState<statistic[]>([])
  const [newPlayerA, setNewPlayerA] = useState("")
  const [newPlayerB, setNewPlayerB] = useState("")

  function addPlayer(team: "A" | "B") {
    const name = (team === "A" ? newPlayerA : newPlayerB).trim()
    if (!name) return

    const player: statistic = {
      id: crypto.randomUUID(),
      name,
      point: 0,
      rebound: 0,
      assist: 0,
      fouls: 0,
      outOfBounds: 0,
    }

    if (team === "A") {
      setDataA((players) => [...players, player])
      setNewPlayerA("")
    } else {
      setDataB((players) => [...players, player])
      setNewPlayerB("")
    }
  }

  return (
    <>
      <section>
        <h1 className="text-center text-6xl">10:00</h1>
      </section>

      {/* Scores */}
      <section className="flex justify-around">
        <Card className="w-[40vw] text-center text-9xl">
          <CardHeader>
            <CardTitle className="text-6xl">
              <input type="text" className="text-center" placeholder="Team A" />
            </CardTitle>
          </CardHeader>
          <div className="flex justify-center items-center gap-4">
            <Button className="text-4xl" onClick={() => setScoreA(scoreA - 1)}>-</Button>
            <span className="text-9xl" style={{ fontFamily: "Tektur" }}>{scoreA}</span>
            <Button className="text-4xl" onClick={() => setScoreA(scoreA + 1)}>+</Button>
          </div>
        </Card>

        <h1 className="text-9xl text-center pt-[50]">VS</h1>

        <Card className="w-[40vw] text-center text-9xl">
          <CardHeader>
            <CardTitle className="text-6xl">
              <input type="text" className="text-center" placeholder="Team B" />
            </CardTitle>
          </CardHeader>
          <div className="flex justify-center items-center gap-4">
            <Button className="text-4xl" onClick={() => setScoreB(scoreB - 1)}>-</Button>
            <span className="text-9xl" style={{ fontFamily: "Tektur" }}>{scoreB}</span>
            <Button className="text-4xl" onClick={() => setScoreB(scoreB + 1)}>+</Button>
          </div>
        </Card>
      </section>

      {/* Tableaux des joueurs */}
      <section className="flex justify-around">
        <div className="container mx-auto py-10 px-10">
          <div className="flex items-start gap-3">
            <div className="flex shrink-0 flex-col gap-2">
              <input
                type="text"
                value={newPlayerA}
                onChange={(event) => setNewPlayerA(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") addPlayer("A")
                }}
                placeholder="Nom du joueur"
                aria-label="Nom du joueur équipe A"
                className="w-36 rounded-md border bg-background px-3 py-2 text-sm"
              />
              <Button onClick={() => addPlayer("A")}>+ Ajouter</Button>
            </div>
            <div className="min-w-0 flex-1">
              <DataTable columns={columns} data={dataA} />
            </div>
          </div>
        </div>

        <div className="container mx-auto py-10 px-10">
          <div className="flex items-start gap-3">
            <div className="flex shrink-0 flex-col gap-2">
              <input
                type="text"
                value={newPlayerB}
                onChange={(event) => setNewPlayerB(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") addPlayer("B")
                }}
                placeholder="Nom du joueur"
                aria-label="Nom du joueur équipe B"
                className="w-36 rounded-md border bg-background px-3 py-2 text-sm"
              />
              <Button onClick={() => addPlayer("B")}>+ Ajouter</Button>
            </div>
            <div className="min-w-0 flex-1">
              <DataTable columns={columns} data={dataB} />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

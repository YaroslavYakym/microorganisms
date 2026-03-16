"use client"

import { useState } from "react"
import { microbes } from "@/data/microbes"
import MicrobeList from "@/components/MicrobeList"
import Controls from "@/components/Controls"

export default function Home() {

  const [filter, setFilter] = useState("all")
  const [sort, setSort] = useState("desc")

  let filtered = [...microbes]

  if (filter !== "all") {
    filtered = filtered.filter((m) => m.type === filter)
  }

  filtered.sort((a, b) => {
    return sort === "asc"
      ? a.abundance - b.abundance
      : b.abundance - a.abundance
  })

  return (
    <main className="main">
      <div className="page">

      <h1>Microorganisms</h1>

      <Controls
        filter={filter}
        setFilter={setFilter}
        sort={sort}
        setSort={setSort}
      />

      <MicrobeList microbes={filtered} />

      
      </div>
    </main>
  )
}

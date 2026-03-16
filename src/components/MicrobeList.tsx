import { Microbe } from "@/types/microbe"
import MicrobeItem from "./MicrobeItem"

type Props = {
  microbes: Microbe[]
}

export default function MicrobeList({ microbes }: Props) {
  return (
    <div className="list">
      {microbes.map((microbe) => (
        <MicrobeItem key={microbe.id} microbe={microbe} />
      ))}
    </div>
  )
}
import { Microbe } from "@/types/microbe"
import "./component.css"

type Props = {
  microbe: Microbe
}

export default function MicrobeItem({ microbe }: Props) {
  return (
    <div className="item">
      <h3>{microbe.name}</h3>
      <p>Type: {microbe.type}</p>
      <p>Abundance: {microbe.abundance}%</p>
      <p>Role: {microbe.role}</p>
    </div>
  )
}
import "./component.css"

type Props = {
  filter: string
  setFilter: (value: string) => void
  sort: string
  setSort: (value: string) => void
}

export default function Controls({ filter, setFilter, sort, setSort }: Props) {
  return (
    <div className="filter">

      <div className="control">
      <label>Filter: </label>
      <select value={filter} onChange={(e) => setFilter(e.target.value)}>
        <option value="all">All</option>
        <option value="bacteria">Bacteria</option>
        <option value="fungi">Fungi</option>
      </select>
</div>

      <div className="control">
      <label>Sort: </label>
      <select value={sort} onChange={(e) => setSort(e.target.value)}>
        <option value="desc">Highest abundance</option>
        <option value="asc">Lowest abundance</option>
      </select>
</div>


    </div>
  )
}
import { memo, useMemo, useCallback, useState } from "react";
import Chart from "./Chart";
import Button from "./Button";

function Dashboard({ data }) {
  const [filter, setFilter] = useState("all");

  // 1) useMemo
  const filteredData = useMemo(() => {
    console.log("Filtering data...");
    return data.filter(item => filter === "all" || item.type === filter);
  }, [data, filter]);

  // 2) useCallback
  const handleFilterChange = useCallback((type) => {
    setFilter(type);
  }, []);

  return (
    <div>
      <h2>Dashboard</h2>

      <Button onClick={() => handleFilterChange("all")} label="All" />
      <Button onClick={() => handleFilterChange("sales")} label="Sales" />

      <Chart data={filteredData} />
    </div>
  );
}

export default memo(Dashboard);

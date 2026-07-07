import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

import { useState } from "react";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const TournamentsChart = () => {
  const productData = ['Product', [288, 300, 543, 8654, 3553, 0]];
  const salesData = ['sales', [65000, 59000, 80000, 81000, 56000, 55000]];
  const revenueData = ['Revenue',  [4500, 5000, 8070, 8110, 5630, 5000]];
  const somethingData = ['Something', [6500, 9000, 800, 8100, 5600, 55000]];

  const [dataState, setDataState] = useState(1);
  const [titleState, setTitleState] = useState(1)
  const title = titleState === 1 ? productData[0] :
    titleState === 2 ? salesData[0] :
    titleState === 3 ? revenueData[0] : somethingData[0]
  const currentData =
    dataState === 1 ? productData[1] :
    dataState === 2 ? salesData[1] :
    dataState === 3 ? revenueData[1] : somethingData[1];

  const data = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "Amount",
        data: currentData,
        backgroundColor: "#6C5CE7",
        borderRadius: 6,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: { legend: { display: false } },
    scales: {
      y: { beginAtZero: true, grid: { color: "rgba(0,0,0,0.05)" } },
      x: { grid: { display: false } },
    },
  };

  const handleNext = () => {
    setDataState((prev) => (prev < 4 ? prev + 1 : 1));
    setTitleState((prev) => (prev < 4 ? prev + 1 : 1));
  };

  return (
    <div className="chart-card">
      <h3>{title}</h3>
      <Bar data={data} options={options} />
      <button onClick={handleNext}>Click</button>
    </div>
  );
};

export default TournamentsChart;
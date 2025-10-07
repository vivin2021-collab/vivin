import React, { useEffect, useState } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

// Register the components you use
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const YieldChart = () => {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch('https://your-app-name.onrender.com/api/data')  // replace with your backend URL
      .then(res => res.json())
      .then(response => {
        const labels = Object.keys(response);
        const yields = labels.map(key => response[key].cropHealth);

        setData({
          labels,
          datasets: [
            {
              label: 'Crop Health',
              data: yields,
              backgroundColor: 'rgba(75,192,192,0.6)',
            }
          ]
        });
      })
      .catch(() => {
        const dummyLabels = ['Alice', 'Bob', 'Charlie'];
        const dummyYields = [1200, 950, 1100];
        setData({
          labels: dummyLabels,
          datasets: [
            {
              label: 'Yield',
              data: dummyYields,
              backgroundColor: 'rgba(75,192,192,0.6)',
            }
          ]
        });
      });
  }, []);

  if (!data) return <div>Loading...</div>;

  return (
    <div>
      <h2>Farmer Yield Chart</h2>
      <Bar data={data} />
    </div>
  );
};

export default YieldChart;


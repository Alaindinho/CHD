import React, { useEffect, useState } from "react";
import { Line } from "react-chartjs-2";
import axios from "axios";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
} from "chart.js";
import { decryptData } from "../Decryptdata";

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement, Tooltip, Legend, PointElement);

const LineChart = () => {
  const [chartData, setChartData] = useState({
    labels: [],
    datasets: [
      {
        label: "Ventes",
        data: [],
        borderColor: "#3b82f6",
        fill: false,
        tension: 0.3,
      },
    ],
  });

  useEffect(() => {
    // Appel à l'API pour récupérer les données
    axios.get("http://localhost:80/CecilehorizonDigitAPI/config/getLineChartData")
      .then((Response) => {

        const encryptedDatas = Response.data.Token;

        const decrypted = decryptData(encryptedDatas);
        if (decrypted) {
          try {
            const token = JSON.parse(decrypted);

            setChartData({
              labels: token.months,
              datasets: [
                {
                  label: "Ventes",
                  data: token.values,
                  borderColor: "#3b82f6",
                  fill: false,
                  tension: 0.3,
                },
              ],
            });

          } catch (e) {
            console.error("Erreur lors de l'analyse des données JSON déchiffrées:", e);
          }
        } else {
          console.error("Erreur lors du déchiffrement");
        }


      })
      .catch((err) => console.error(err));
  }, []);

  const options = {
    responsive: true,
    plugins: {
      legend: { display: false },
      tooltip: { enabled: true },
    },
    animation: {
      onComplete: function () {
        const chart = this;
        const ctx = chart.ctx;

        ctx.font = "14px Arial";
        ctx.textAlign = "center";
        ctx.textBaseline = "bottom";

        const data = chart.data.datasets[0].data;

        data.forEach((value, index) => {
          if (index === 0) return; // Pas de flèche pour le premier point
          const previous = data[index - 1];
          const symbol = value >= previous ? "↑" : "↓";

          const x = chart.getDatasetMeta(0).data[index].x;
          const y = chart.getDatasetMeta(0).data[index].y;

          ctx.fillStyle = value >= previous ? "green" : "red";
          ctx.fillText(symbol, x, y - 10);
        });
      },
    },
  };


  return <Line data={chartData} options={options} />;
};

export default LineChart;

"use client"
import { useEffect, useRef } from "react";
import Chart from "chart.js/auto";

const LineChart = ({ dataLabels, label, dataChart, borderColor }) => {



    const chartRef = useRef(null);
    const chartInstance = useRef(null);

    useEffect(() => {
        if (chartInstance.current) {
            chartInstance.current.destroy();
        }

        const ctx = chartRef.current.getContext("2d");

        chartInstance.current = new Chart(ctx, {
            type: "line",
            data: {
                labels: dataLabels,
                datasets: [
                    {
                        label: label,
                        data: dataChart,
                        borderColor: borderColor,
                        backgroundColor: "rgba(0, 0, 255, 0.2)",
                        borderWidth: 1,
                    },

                ],
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
            },
        });

        return () => {
            if (chartInstance.current) {
                chartInstance.current.destroy();
            }
        };
    }, []);

    return <canvas ref={chartRef} className="m-4" />;
};

export default LineChart;

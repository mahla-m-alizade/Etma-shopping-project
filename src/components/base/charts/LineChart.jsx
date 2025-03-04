
"use client";
import { useEffect, useRef } from "react";
import Chart from "chart.js/auto";

const LineChart = ({ dataLabels, label, dataChart, borderColor, labelX = '', labelY = '' }) => {
    const chartRef = useRef(null);
    const chartInstance = useRef(null);

    useEffect(() => {
        if (!chartRef.current) return;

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
                        backgroundColor: "rgba(255, 99, 132, 0.2)",
                        borderWidth: 1,
                        pointBackgroundColor: borderColor,
                        pointRadius: 2,
                        tension: 0.3,
                    },
                ],
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: true,
                        position: "top",
                    },
                },
                scales: {
                    x: {
                        title: {
                            display: true,
                            text: labelX,
                        },
                    },
                    y: {
                        title: {
                            display: true,
                            text: labelY,
                        },
                        beginAtZero: true,
                    },
                },
            },
        });

        return () => {
            if (chartInstance.current) {
                chartInstance.current.destroy();
            }
        };
    }, [dataLabels, label, dataChart, borderColor]);

    return <canvas ref={chartRef} className="mx-2 my-6 w-full h-[200px]" />;
};

export default LineChart;

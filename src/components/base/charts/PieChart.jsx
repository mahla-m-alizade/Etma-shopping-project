"use client"

import { useEffect, useRef } from "react";
import Chart from "chart.js/auto";

const PieChart = () => {
    const chartRef = useRef(null);
    const chartInstance = useRef(null);

    useEffect(() => {
        if (chartInstance.current) {
            chartInstance.current.destroy(); // جلوگیری از خطای ایجاد مجدد چارت
        }

        const ctx = chartRef.current.getContext("2d");

        chartInstance.current = new Chart(ctx, {
            type: "pie", // یا "doughnut" برای مدل دونات
            data: {
                labels: ["دیجیتال", "پوشاک", "خوراکی", "کتاب", "ورزشی"],
                datasets: [
                    {
                        label: "فروش دسته‌بندی‌ها",
                        data: [300, 500, 200, 400, 250],
                        backgroundColor: [
                            "red",
                            "blue",
                            "green",
                            "purple",
                            "orange",
                        ],
                        hoverOffset: 4,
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

    return <canvas ref={chartRef} />;
};

export default PieChart;

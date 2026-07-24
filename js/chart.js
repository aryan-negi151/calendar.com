let categoryChart;

function updateChart() {

    const events = getEvents();

    const categories = {
        Work: 0,
        Study: 0,
        Personal: 0,
        Birthday: 0
    };

    events.forEach(event => {

        if (categories[event.category] !== undefined) {

            categories[event.category]++;

        }

    });

    const ctx = document
        .getElementById("categoryChart")
        .getContext("2d");

    if (categoryChart) {

        categoryChart.destroy();

    }

    categoryChart = new Chart(ctx, {

        type: "doughnut",

        data: {

            labels: Object.keys(categories),

            datasets: [{

                data: Object.values(categories),

                backgroundColor: [

                    "#3b82f6",
                    "#10b981",
                    "#f59e0b",
                    "#ef4444"

                ]

            }]

        },

        options: {

            responsive: true,

            plugins: {

                legend: {

                    position: "bottom"

                }

            }

        }

    });

}
const ctx = document.getElementById('pieChart').getContext('2d');
const pieChart = new Chart(ctx, {
    type: 'pie',
    data: {
        labels: ['Parkir VVIP', 'Parkir Roda 2', 'Parkir Umum'],
        datasets: [{
            label: 'Jenis Parkir',
            data: [30, 50, 20],  // Ganti dengan data yang ada
            backgroundColor: ['#ff6384', '#36a2eb', '#cc65fe'],
        }]
    },
    options: {
        responsive: true
    }
});

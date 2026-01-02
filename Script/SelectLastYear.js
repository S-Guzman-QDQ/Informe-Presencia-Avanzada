function selectLastYearRange() {
    let today = new Date();
    var lastYear = new Date(today);
    lastYear.setFullYear(lastYear.getFullYear() - 1);

    // Find the Highcharts chart dynamically
    var charts = Highcharts.charts || [];
    for (var i = 0; i < charts.length; i++) {
        var chart = charts[i];
        if (chart && chart.xAxis && chart.xAxis[0] && chart.xAxis[0].options && chart.xAxis[0].options.type === 'datetime') {
            // Update chart selection
            chart.xAxis[0].setExtremes(lastYear.getTime(), today.getTime());
            return; // Exit the loop once chart is found and updated
        }
    }

    // Log error if chart is not found
    console.error('Highcharts datetime chart not found.');
}
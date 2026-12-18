// This file has my jQuery code

$(document).ready(function () {

    // TOP ALBUMS
    $('#albumSwitch button').click(function () {
        $('#albumSwitch button').removeClass('active');
        $(this).addClass('active');

        // put the new names and numbers in the chart
        if ($(this).data('show') == 'daily') {
            albumsChart.data.labels = ['i care so much...', "Y'all", 'God Save The Three', 'May It Never Falter', "then i'll be happy", 'old dog, new tricks'];
            albumsChart.data.datasets[0].data = [91.6, 62.4, 55.0, 26.0, 25.4, 24.3];
            albumsChart.data.datasets[0].label = 'thousand streams a day';
            albumsChart.data.datasets[0].backgroundColor = 'rgb(61, 84, 22)';
        } else {
            albumsChart.data.labels = ["then i'll be happy", 'old dog, new tricks', 'i care so much...', "Y'all", 'May It Never Falter', 'God Save The Three'];
            albumsChart.data.datasets[0].data = [155.1, 155.0, 120.8, 53.4, 39.9, 21.4];
            albumsChart.data.datasets[0].label = 'million streams';
            albumsChart.data.datasets[0].backgroundColor = 'rgb(25, 25, 25)';
        }

        albumsChart.update();
    });


    // TOP SONGS
    $('#songSwitch button').click(function () {
        $('#songSwitch button').removeClass('active');
        $(this).addClass('active');

        if ($(this).data('show') == 'daily') {
            songsChart.data.labels = ['the prom', 'Pardon My French', 'The Troubles', 'astrid', 'The Band'];
            songsChart.data.datasets[0].data = [66.4, 20.3, 11.7, 10.8, 9.7];
            songsChart.data.datasets[0].label = 'thousand streams a day';
            songsChart.data.datasets[0].backgroundColor = 'rgb(61, 84, 22)';
        } else {
            songsChart.data.labels = ['the prom', 'astrid', 'f*ck this town', 'i wanna slam my head...', 'heather'];
            songsChart.data.datasets[0].data = [63.4, 61.3, 56.6, 34.6, 30.3];
            songsChart.data.datasets[0].label = 'million streams';
            songsChart.data.datasets[0].backgroundColor = 'rgb(25, 25, 25)';
        }

        songsChart.update();
    });

    // HIS STORY
    // when you click a year, show the story for that year
    $('.years button').click(function () {
        // data-year in the html is the same as the id of the story
        let year = $(this).data('year');

        $('.years button').removeClass('active');
        $(this).addClass('active');

        $('.story').hide();
        $('#' + year).fadeIn();
    });
    
});
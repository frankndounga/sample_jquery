$(function(){
    $('p').hide()
    $('.first').fadeIn(3000)

    $('.first').on('click', function() {
        $('.second').fadeIn(2000)
    })

    $('.second').on('click', function() {
        $('.third').fadeIn(2000)
    })
    $('.second + p').on('click', function() {
        $('body').css('background', 'url("anim.gif") no-repeat')
    })

})
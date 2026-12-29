(function(){
	'use strict';
	if($('.top-bar').length>0)
		var t = $('.top-bar').height();
	else t=0;
	// Clear click-open menus on sibling navigation, including touch and keyboard.
    $('#menu > ul > li').on('pointerenter focusin', function () {
        $(this).siblings('.hover').removeClass('hover')
            .children('.contact-nav-toggle').attr('aria-expanded', 'false');
    });
    $('.header-section .arrow:not(.contact-nav-toggle)').click(function(){

		if($(this).parent().hasClass('hover')){
			$(this).parent().removeClass("hover");
		}else{
			$(this).parent().addClass("hover");
		}
	});
	// The CONTACT link remains a link; its adjacent button controls its submenu.
	$('.contact-nav-toggle').on('click', function () {
		var button = $(this);
		var opened = button.attr('aria-expanded') !== 'true';
		button.attr('aria-expanded', String(opened));
		button.parent().toggleClass('hover', opened);
	});
	$('.contact-nav').on('keydown', function (event) {
		if (event.key === 'Escape') {
			$(this).removeClass('hover');
			$(this).children('.contact-nav-toggle').attr('aria-expanded', 'false').trigger('focus');
		}
	});
	$('.contact-nav').on('focusout', function (event) {
		if (!this.contains(event.relatedTarget)) {
			$(this).removeClass('hover').children('.contact-nav-toggle').attr('aria-expanded', 'false');
		}
	});
	$('.search-parent > a').click(function(){

		if($(this).parent().hasClass('active')){
			$(this).parent().removeClass("active");
		}else{
			$(this).parent().addClass("active");
		}
		$('.cart-parent').removeClass("active");
		$('#menu').removeClass("in");
	});
	$('.cart-parent > a').click(function(){

		if($(this).parent().hasClass('active')){
			$(this).parent().removeClass("active");
		}else{
			$(this).parent().addClass("active");
		}
		$('.search-parent').removeClass("active");
		$('#menu').removeClass("in");
	});
	$('.close-btn').click(function(){
		$('.search-parent').removeClass("active");
		$('#menu li').removeClass('hover').children('.contact-nav-toggle').attr('aria-expanded', 'false');
		$('.cart-parent').removeClass("active");


	});
	$('.menu-icon').click(function(){
		$('.search-parent').removeClass("active");
		$('.cart-parent').removeClass("active");
	})
	$('#menu li').click(function(){
		if($(window).width()<1001){
			$('.search-parent').removeClass("active");
			$('.cart-parent').removeClass("active");
		}
	});
	var k=0;
	$(window).scroll(function(){
		if($(window).width()>1000){
			if($(window).scrollTop()>200+t){
				$('.header-section').removeAttr('style').addClass('pin');
			}else{

				$('.header-section').css({top:-$(window).scrollTop()}).removeClass('pin');
			}if($(window).scrollTop()>150+t){
				$('.header-section').addClass('before');
			}else{

				$('.header-section').removeClass('before');
			}

		}else{

			//$('.header-section').css({top:$(window).scrollTop()})
			if($(window).scrollTop()<k){
				$('.header-section').addClass('off').removeClass('woff').removeAttr('style');
				$('#menu').removeClass('in');
				$('.search-parent').removeClass('active');
				$('.cart-parent').removeClass('active');
				k=0;
			}
		}
		if($(window).scrollTop()>t){
			if(!$('.header-section').hasClass('woff')){
				$('.header-section').addClass('pin-start').addClass('off');
			}

		}else{
			$('.header-section').removeClass('pin-start').removeClass('off');
		}
	});
	if($(window).scrollTop()>150+t){
		$('.header-section').addClass('pin');
	}else{
		$('.header-section').removeAttr('style').removeClass('pin');
	}
	$(window).resize(function(){
		if($(window).width()>1000){
			$('.header-section').removeAttr('style');
		}
	});
	if($(window).scrollTop()>t){
		$('.header-section').addClass('off').addClass('pin-start');
	}else{
		$('.header-section').removeClass('off').removeClass('pin-start');
	}
	$('.menu-icon').click(function(){
		if($('#menu').hasClass('in')){
			$('.header-section').addClass('off').removeClass('woff').removeAttr('style');
			if($(window).scrollTop()>t){
				if(!$('.header-section').hasClass('woff')){
					$('.header-section').addClass('pin-start').addClass('off');
				}

			}else{
				$('.header-section').removeClass('pin-start').removeClass('off');
			}

		}else{
			k=$(window).scrollTop();
			$('.header-section').removeClass('off').addClass('woff').css({top:$(window).scrollTop()});
		}
	})

	$('.cart-parent >a').click(function(){
		if($(window).width()<1001){
			if(!$('.cart-parent').hasClass('active')){
				$('.header-section').addClass('off').removeClass('woff').removeAttr('style');
				if($(window).scrollTop()>t){
					if(!$('.header-section').hasClass('woff')){
						$('.header-section').addClass('pin-start').addClass('off');
					}

				}else{
					$('.header-section').removeClass('pin-start').removeClass('off');
				}
			}else{
				k=$(window).scrollTop();
				$('.header-section').removeClass('off').addClass('woff').css({top:$(window).scrollTop()});
			}
		}
	})
	$('.search-parent >a').click(function(){
		if($(window).width()<1001){
			if(!$('.search-parent').hasClass('active')){
				$('.header-section').addClass('off').removeClass('woff').removeAttr('style');
				if($(window).scrollTop()>t){
					if(!$('.header-section').hasClass('woff')){
						$('.header-section').addClass('pin-start').addClass('off');
					}

				}else{
					$('.header-section').removeClass('pin-start').removeClass('off');
				}
			}else{
				k=$(window).scrollTop();
				$('.header-section').removeClass('off').addClass('woff').css({top:$(window).scrollTop()});
			}
		}
	})
})();
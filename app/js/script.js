class TypingEffect {
    constructor(element, text, typingSpeed = 100, deletingSpeed = 100, delay = 2000) {
        this.element = element; // Maqsad element
        this.text = text; // Yozilishi kerak bo'lgan matn
        this.typingSpeed = typingSpeed; // Harf qo'shish tezligi
        this.deletingSpeed = deletingSpeed; // Harf o'chirish tezligi
        this.delay = delay; // Yozish/o'chirish orasidagi kutish vaqti
        this.index = 0; // Matn indeksini boshqarish
        this.isDeleting = false; // O'chirish holati
        this.init(); // Jarayonni boshlash
    }   

    type() {
        const currentText = this.text.slice(0, this.index);
        this.element.textContent = currentText;

        if (!this.isDeleting && this.index < this.text.length) {

            this.index++;
            setTimeout(() => this.type(), this.typingSpeed);
        } else if (this.isDeleting && this.index > 0) {

            this.index--;
            setTimeout(() => this.type(), this.deletingSpeed);
        } else {
            // Yo yozish, yo o'chirish tugadi
            this.isDeleting = !this.isDeleting;
            setTimeout(() => this.type(), this.delay);
        }
    }

    init() {
        this.type();
    }
}

window.addEventListener('load', function () {
    // preloader
    let preloader = this.document.querySelector('.preloader')
    this.setTimeout(function () {
        preloader.style.display = 'none'
        document.body.style.overflowY = 'scroll'
    }, 3000)
    const navElement = document.querySelector('header nav h1 span');
    if (navElement) {
        new TypingEffect(navElement, "saytiga xush kelibsiz!!!");
    }

    const sectionElement = document.querySelector('section h1 span');
    if (sectionElement) {
        new TypingEffect(sectionElement, "Eng zamonaviy sun'iy intelektlar!");
    }



    // input search


    var inputsearch = document.querySelector('section.search input')
    console.log(inputsearch)

    inputsearch.addEventListener('focus', function () {
        if (this.placeholder === 'Ozingizga kerakli Bot nomini yozing') {
            this.placeholder = '';  // placeholder matnini o'chirish
        }
    });
    inputsearch.addEventListener('blur', function () {
        if (this.placeholder === '') {
            this.placeholder = 'Ozingizga kerakli Bot nomini yozing';
        }
    });

    inputsearch.addEventListener('input', function (e) {
        var regexp = /^[a-zA-Z]+$/;
        if (!regexp.test(this.value)) {
            this.value = this.value.replace(/[^a-zA-Z]+/g, '');
        }
    })

    // lupa

    var lupa = document.querySelector('section.search i')
    console.log(lupa)

    lupa.addEventListener('click', function () {
        inputsearch.focus();
    })

    // input bosganda bot nomi chqib kelishi
    var searchinp = document.querySelector('section.search input');
    var p = document.querySelectorAll('.All-Bots-Search p');
    searchinp.addEventListener('input', function () {
        var searchValue = this.value.toLowerCase();

        // Har bir paragrafni tekshirish
        p.forEach(function (item) {
            if (item.textContent.toLowerCase().indexOf(searchValue) === -1) {
                item.style.display = 'none';
            } else {
                item.style.display = 'block';
            }
        });
    });



    // a sekin scroll boladi


    // Barcha <a> elementlarni olaylik
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault(); // Standart xatti-harakatni to'xtatamiz

            const targetId = this.getAttribute('href').substring(1); // href dan maqsad IDni olamiz
            const targetElement = document.getElementById(targetId);

            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth', // Silliq skroll qilish
                    block: 'start' // Maqsad elementning yuqorisidan boshlash
                });
            }
        });
    });



    //  ekranni pastga tushirganda tepaga chiqish uchun paydo boladigan dumaloq

    $(window).scroll(function () {
        var scrollTop = $(this).scrollTop()
        console.log(scrollTop)
        var btnNavTop = $('header nav button')
        console.log(btnNavTop)
        if (scrollTop >= 500) {
            btnNavTop.show(500).off('click').click(function () {
                $('html , body').animate({
                    scrollTop: 0
                }, 500)
            })
        } else {
            btnNavTop.hide(500)
        }
    });





    var allBotsParagraphs = $('.AllBots .right-box p'); // section.search ichidagi barcha <p>
    var searchParagraphs = $('.All-Bots-Search p'); // section.AllBots ichidagi barcha <p>

    // Qidiruv bo'limidagi <p> elementlariga bosilganda
    searchParagraphs.on('click', function () {
        var attr = $(this).attr('id'); // Bosilgan elementning ID sini olish
        console.log('Bosilgan element ID:', attr);

        if (attr) {
            // AllBots bo'limidagi mos keladigan elementni topish
            var targetElement = allBotsParagraphs.filter('#' + attr); // ID bo'yicha moslikni topish
            console.log('Target element:', targetElement);

            if (targetElement.length) {
                var offsetY = targetElement.offset().top - 80; // Offset qiymatini topish
                $('html, body').animate(
                    {
                        scrollTop: offsetY, // Sahifani siljitish
                    },
                    1000 // 1 soniya ichida animatsiya
                );
            } else {
                console.error('Mos keladigan element topilmadi:', attr);
            }
        } else {
            console.error('Bosilgan elementda ID mavjud emas.');
        }
    })


    const mediaQuery = window.matchMedia('(max-width: 768px)');

    if (mediaQuery.matches) {
        $(window).on('scroll', function () {
            var scrollTop = $(this).scrollTop();
            var btnNavTop = $('header nav button');

            if (scrollTop >= 1500) {
                btnNavTop.stop(true, true).fadeIn(500).off('click').on('click', function () {
                    $('html, body').animate({
                        scrollTop: 0
                    }, 500);
                });
            } else {
                btnNavTop.stop(true, true).fadeOut(500);
            }
        });
    }





});


// =====================================
// TEMEL AYARLAR
// =====================================

const $ = id => document.getElementById(id);

const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
).matches;

const music = $('music');

music.volume = 0.45;

let started = false;


// =====================================
// HARF HARF YAZILACAK MESAJ
// =====================================

const apology =

    'Keşke zamanı geri alabilseydim. ' +

    'Keşke seni kırmadan önce durup ' +
    'yaptığım şeyin sonuçlarını düşünebilseydim. ' +

    'Ama geçmişi değiştiremeyeceğimi biliyorum. ' +

    'Pişmanlığım senin yaşadığın kırgınlığı ' +
    'ortadan kaldırmıyor. ' +

    'Sana yaşattığım acının sorumluluğunu ' +
    'almak ve bundan sonra davranışlarımla ' +
    'daha iyi biri olmak istiyorum. ' +

    'Senden gerçekten özür dilerim.';


// =====================================
// MÜZİK KONTROLÜ
// =====================================

function playMusic() {

    music.play().catch(() => {

        $('sound').textContent = '♪';

        $('sound').setAttribute(
            'aria-label',
            'Müziği başlat'
        );
    });
}

$('sound').addEventListener('click', () => {

    if (music.paused) {

        playMusic();

    } else {

        music.pause();
    }
});

music.addEventListener('play', () => {

    $('sound').textContent = '♫';

    $('sound').setAttribute(
        'aria-label',
        'Müziği durdur'
    );
});

music.addEventListener('pause', () => {

    $('sound').textContent = '♪';

    $('sound').setAttribute(
        'aria-label',
        'Müziği başlat'
    );
});


// =====================================
// SİTEYİ BAŞLAT
// =====================================

$('start').addEventListener('click', () => {

    if (started) return;

    started = true;

    playMusic();

    $('intro').hidden = true;

    $('main').hidden = false;

    window.scrollTo({
        top: 0,
        behavior: 'instant'
    });

    initReveal();

    initTyping();

    updateProgress();
});


// =====================================
// KAYDIRDIKÇA BELİREN BÖLÜMLER
// =====================================

function initReveal() {

    const elements =
        document.querySelectorAll('.reveal');

    if (
        reducedMotion ||
        !('IntersectionObserver' in window)
    ) {

        elements.forEach(element => {

            element.classList.add('visible');
        });

        return;
    }

    document.body.classList.add('js-ready');

    const observer = new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        'visible'
                    );

                    observer.unobserve(entry.target);
                }
            });
        },

        {
            threshold: 0.08
        }
    );

    elements.forEach(element => {

        observer.observe(element);
    });
}


// =====================================
// HARF HARF YAZILAN ÖZÜR
// =====================================

let typed = false;

function typeMessage() {

    if (typed) return;

    typed = true;

    const target = $('typing');

    if (reducedMotion) {

        target.textContent = apology;

        return;
    }

    target.classList.add('writing');

    let index = 0;

    function write() {

        target.textContent =
            apology.slice(0, ++index);

        if (index < apology.length) {

            setTimeout(write, 30);

        } else {

            target.classList.remove('writing');

            updateProgress();
        }
    }

    write();
}

function initTyping() {

    if (!('IntersectionObserver' in window)) {

        typeMessage();

        return;
    }

    const observer = new IntersectionObserver(

        entries => {

            if (entries.some(
                entry => entry.isIntersecting
            )) {

                typeMessage();

                observer.disconnect();
            }
        },

        {
            threshold: 0.1
        }
    );

    observer.observe($('typing'));
}


// =====================================
// FOTOĞRAF KONTROLÜ
// =====================================

document.querySelectorAll('.photo-frame img')
    .forEach(image => {

        function handleError() {

            image.hidden = true;
        }

        image.addEventListener(
            'error',
            handleError
        );

        if (
            image.complete &&
            image.naturalWidth === 0
        ) {

            handleError();
        }
    });


// =====================================
// MEKTUP AÇILMA ANİMASYONU
// =====================================

let letterOpened = false;

$('letterBtn').addEventListener('click', () => {

    if (letterOpened) return;

    letterOpened = true;

    $('letterBtn').classList.add('open');

    $('letterBtn').setAttribute(
        'aria-expanded',
        'true'
    );

    $('letterHint').textContent =
        'Kalbimden geçenler...';

    setTimeout(() => {

        $('letter').hidden = false;

        updateProgress();

        $('letter').scrollIntoView({

            behavior: reducedMotion
                ? 'auto'
                : 'smooth',

            block: 'start'
        });

    }, reducedMotion ? 0 : 700);
});


// =====================================
// GÜL YAPRAKLARI
// =====================================

function createPetal() {

    if (document.hidden) return;

    const petal = document.createElement('span');

    petal.className = 'petal';

    const size = 8 + Math.random() * 13;

    const duration = 9 + Math.random() * 7;

    petal.style.width = size + 'px';

    petal.style.height = size * 1.5 + 'px';

    petal.style.left =
        Math.random() * 100 + '%';

    petal.style.animationDuration =
        duration + 's';

    petal.style.setProperty(

        '--drift',

        (Math.random() - 0.5) * 180 + 'px'
    );

    $('petals').appendChild(petal);

    setTimeout(() => {

        petal.remove();

    }, duration * 1000 + 200);
}

if (!reducedMotion) {

    setInterval(createPetal, 700);
}


// =====================================
// OKUMA İLERLEME ÇUBUĞU
// =====================================

function updateProgress() {

    if (!started) return;

    const height =

        document.documentElement.scrollHeight -

        window.innerHeight;

    const percent = height > 0

        ? Math.min(
            100,
            Math.max(
                0,
                window.scrollY / height * 100
            )
        )

        : 0;

    $('progress').style.width = percent + '%';
}

window.addEventListener(

    'scroll',

    updateProgress,

    { passive: true }
);

window.addEventListener(

    'resize',

    updateProgress
);


// =====================================
// BAŞA DÖN
// =====================================

$('back').addEventListener('click', () => {

    window.scrollTo({

        top: 0,

        behavior: reducedMotion
            ? 'auto'
            : 'smooth'
    });
});

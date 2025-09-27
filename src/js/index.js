// Import SCSS để Rollup có thể xử lý
import '../scss/main.scss';

const AOSTN823 = (() => {
    let globalOptions = {
        offset: 120,
        duration: 600,
        easing: 'ease',
        delay: 0,
        once: true,
    };

    const init = (userOptions = {}) => {
        // Ghi đè cài đặt mặc định bằng cài đặt của người dùng
        globalOptions = { ...globalOptions, ...userOptions };

        const elements = document.querySelectorAll('[data-aos]');

        if (elements.length === 0) {
            console.warn('AOSTN823: No elements to animate found.');
            return;
        }

        const observer = new IntersectionObserver(
            (entries, observerInstance) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const el = entry.target;
                        applyAnimation(el);

                        if (globalOptions.once) {
                            observerInstance.unobserve(el);
                        }
                    }
                });
            },
            {
                rootMargin: `-${globalOptions.offset}px 0px`,
            }
        );

        elements.forEach(el => observer.observe(el));
    };

    const applyAnimation = (el) => {
        const duration = el.dataset.aosDuration || globalOptions.duration;
        const easing = el.dataset.aosEasing || globalOptions.easing;
        const delay = el.dataset.aosDelay || globalOptions.delay;

        // Áp dụng các tùy chỉnh bằng cách thiết lập Biến CSS trên phần tử
        el.style.setProperty('--aos-duration', `${duration}ms`);
        el.style.setProperty('--aos-easing', easing);
        el.style.setProperty('--aos-delay', `${delay}ms`);

        // Thêm class để kích hoạt animation
        el.classList.add('aos-animate');
    };

    return {
        init,
    };
})();

// Gán vào window để có thể sử dụng global trong file UMD
export default AOSTN823;
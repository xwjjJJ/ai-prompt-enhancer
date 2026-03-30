const lengthSlider = document.getElementById('length');
const lengthValue = document.getElementById('lengthValue');
lengthSlider.addEventListener('input', () => {
    lengthValue.textContent = lengthSlider.value;
});

const styleWords = {
    '写实': '超写实风格，照片级画质，真实光影，8K分辨率',
    '二次元': '精美二次元插画，赛璐璐风格，柔和色彩，动漫质感',
    '油画': '古典油画质感，厚涂笔触，印象派风格，画布纹理',
    '赛博朋克': '赛博朋克风格，霓虹灯光，未来城市，科技感',
    '水墨风': '中国传统水墨画风格，留白意境，毛笔笔触，诗意'
};

const detailMap = {
    '简洁': '',
    '详细': '丰富细节，精致构图，',
    '极致详细': '极致细节，微距质感，高清纹理，光影层次，'
};

function enhancePrompt(original, style, detail, length) {
    if (!original.trim()) return null;

    let enhanced = `${styleWords[style]}，${detailMap[detail]}${original}`;

    if (enhanced.length > length) {
        enhanced = enhanced.substring(0, length - 3) + '...';
    } else if (enhanced.length < length && length - enhanced.length > 15) {
        enhanced += '，大师级作品，艺术感强烈，视觉冲击力十足';
        if (enhanced.length > length) {
            enhanced = enhanced.substring(0, length - 3) + '...';
        }
    }

    return enhanced;
}

const enhanceBtn = document.getElementById('enhanceBtn');
const resultBox = document.getElementById('result');

enhanceBtn.addEventListener('click', () => {
    const originalPrompt = document.getElementById('prompt').value.trim();

    if (!originalPrompt) {
        resultBox.textContent = '⚠️ 请在上方输入描述内容';
        resultBox.style.background = '#fee2e2';
        setTimeout(() => {
            resultBox.style.background = 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)';
        }, 1500);
        return;
    }

    const style = document.getElementById('style').value;
    const detail = document.getElementById('detail').value;
    const length = parseInt(lengthSlider.value);

    resultBox.textContent = '✨ AI 正在思考中...';
    resultBox.style.opacity = '0.7';

    setTimeout(() => {
        const enhanced = enhancePrompt(originalPrompt, style, detail, length);
        resultBox.textContent = enhanced;
        resultBox.style.opacity = '1';
    }, 600);
});
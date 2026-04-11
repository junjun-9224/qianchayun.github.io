// JavaScript文件
console.log('HTML项目框架已加载');

// 添加简单的交互功能
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM加载完成');
    
    // 为导航链接添加点击事件
    const navLinks = document.querySelectorAll('nav ul li a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('点击了导航链接:', this.textContent);
        });
    });
});
const stocks = [
    {
        name: "Alibaba Group",
        description: "ผู้นำด้านอีคอมเมิร์ซและโครงสร้างพื้นฐานดิจิทัลระดับโลก",
        logo: "https://www.vectorlogo.zone/logos/alibabagroup/alibabagroup-icon.svg", 
        url: "https://www.alibaba.com" // เพิ่มลิงก์เว็บไซต์
    },
    {
        name: "eBay Inc.",
        description: "แพลตฟอร์มการซื้อขายออนไลน์ที่เชื่อมต่อผู้คนทั่วทุกมุมโลก",
        logo: "https://www.vectorlogo.zone/logos/ebay/ebay-ar21.svg",
        url: "https://www.ebay.com"
    },
    {
        name: "JD.com",
        description: "ผู้ให้บริการอีคอมเมิร์ซที่เน้นเทคโนโลยีและโลจิสติกส์ประสิทธิภาพสูง",
        logo: "https://cdn.brandfetch.io/id8PjUiayu/w/250/h/200/theme/dark/idmg8YcwFA.png?c=1bxid64Mup7aczewSAYMX&t=1761812948275",
        url: "https://global.jd.com"
    
    },
    {
        name: "Chewy",
        description: "แหล่งรวมผลิตภัณฑ์และบริการสำหรับสัตว์เลี้ยงแบบครบวงจร",
        logo: "https://cdn.brandfetch.io/idbvs3ZCKi/theme/dark/logo.svg?c=1bxid64Mup7aczewSAYMX&t=172595258277",
        url: "https://www.chewy.com"
    }
];

const container = document.getElementById('stock-container');

function displayStocks() {
    container.innerHTML = ""; 
    stocks.forEach((stock, index) => {
        // ครอบส่วน card ด้วย <a href="..."> เพื่อให้คลิกได้ทั้งใบ
        const cardHtml = `
            <a href="${stock.url}" target="_blank" class="card-link">
                <div class="card" style="animation: fadeInUp 0.5s ease forwards ${index * 0.1}s; opacity: 0;">
                    <div class="logo-container">
                        <img src="${stock.logo}" alt="${stock.name}">
                    </div>
                    <h3>${stock.name}</h3>
                    <p class="description">${stock.description}</p>
                    <button class="view-btn">VISIT WEBSITE</button>
                </div>
            </a>
        `;
        container.innerHTML += cardHtml;
    });
}

// ส่วน Animation (คงเดิม)
const style = document.createElement('style');
style.innerHTML = `
    @keyframes fadeInUp {
        from { opacity: 0; transform: translateY(30px); }
        to { opacity: 1; transform: translateY(0); }
    }
`;
document.head.appendChild(style);

displayStocks();
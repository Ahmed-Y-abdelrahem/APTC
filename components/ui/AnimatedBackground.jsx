'use client';

import { useEffect, useRef, useState } from 'react';
import { useTheme } from 'next-themes';

export default function PowerContractorAnimatedBackground() {
  const canvasRef = useRef(null);
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const animationRef = useRef(null);
  
  // مراجع للعناصر المختلفة
  const powerGridRef = useRef({
    substations: [],
    transmissionLines: [],
    distributionNodes: [],
    powerFlow: [],
    solarPanels: [],
    windTurbines: [],
    constructionElements: []
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    // نظام ألوان براند شركة مقاولات الكهرباء والطاقة
    const brandColors = {
      powerBlue: '#0066CC',       // أزرق الطاقة الرئيسي
      energyYellow: '#FFCC00',    // أصفر الطاقة
      transmissionOrange: '#FF6600', // برتقالي نقل الطاقة
      constructionGray: '#4A5568',   // رمادي المعدات الإنشائية
      safetyGreen: '#00AA55',     // أخضر السلامة
      highVoltagePurple: '#9933CC', // بنفسجي الجهد العالي
      solarGold: '#FFAA00',       // ذهبي الطاقة الشمسية
      windCyan: '#00CCCC'         // سماوي طاقة الرياح
    };

    // ألوان السمة الفاتحة والداكنة
    const themeColors = {
      light: {
        backgroundGradient: [
          {color: 'rgba(240, 245, 255, 0.9)', pos: 0},   // أزرق فاتح جداً
          {color: 'rgba(230, 240, 255, 0.7)', pos: 0.5}, 
          {color: 'rgba(240, 248, 255, 0.9)', pos: 1}
        ],
        gridLines: 'rgba(0, 102, 204, 0.08)',
        substationBase: '#2D3748',
        transmissionLine: 'rgba(0, 102, 204, 0.4)',
        distributionLine: 'rgba(255, 102, 0, 0.3)',
        text: '#1A202C',
        shadow: 'rgba(0, 0, 0, 0.1)'
      },
      dark: {
        backgroundGradient: [
          {color: 'rgba(10, 25, 47, 0.95)', pos: 0},    // أزرق داكن
          {color: 'rgba(15, 32, 60, 0.85)', pos: 0.5},
          {color: 'rgba(10, 25, 47, 0.95)', pos: 1}
        ],
        gridLines: 'rgba(0, 178, 255, 0.1)',
        substationBase: '#E2E8F0',
        transmissionLine: 'rgba(0, 178, 255, 0.5)',
        distributionLine: 'rgba(255, 153, 0, 0.5)',
        text: '#F7FAFC',
        shadow: 'rgba(255, 255, 255, 0.1)'
      }
    };

    const currentTheme = theme === 'dark' ? themeColors.dark : themeColors.light;

    // توليد محطة فرعية (Substation)
    class Substation {
      constructor(x, y, type = 'primary') {
        this.x = x;
        this.y = y;
        this.type = type; // 'primary', 'distribution', 'converter'
        this.size = type === 'primary' ? 24 : type === 'converter' ? 20 : 16;
        this.rotation = 0;
        this.pulse = 0;
        this.pulseSpeed = 0.03 + Math.random() * 0.02;
        this.transformers = [];
        this.circuitBreakers = [];
        this.voltageLevel = type === 'primary' ? '500kV' : type === 'converter' ? 'HVDC' : '132kV';
        this.active = true;
        
        // إضافة محولات داخل المحطة
        for (let i = 0; i < (type === 'primary' ? 3 : 2); i++) {
          this.transformers.push({
            x: this.x + (Math.random() - 0.5) * this.size * 0.8,
            y: this.y + (Math.random() - 0.5) * this.size * 0.8,
            size: 4 + Math.random() * 3
          });
        }
        
        // إضافة قواطع دوائر
        for (let i = 0; i < 4; i++) {
          this.circuitBreakers.push({
            angle: (i * Math.PI) / 2,
            state: Math.random() > 0.3 ? 'closed' : 'open'
          });
        }
      }
      
      draw(ctx) {
        const pulseEffect = Math.sin(this.pulse) * 3;
        
        // تأثير توهج للمحطة النشطة
        if (this.active) {
          const glow = ctx.createRadialGradient(
            this.x, this.y, 0,
            this.x, this.y, this.size * 2 + pulseEffect
          );
          glow.addColorStop(0, theme === 'dark' 
            ? `rgba(0, 178, 255, 0.3)` 
            : `rgba(0, 102, 204, 0.2)`);
          glow.addColorStop(1, 'transparent');
          
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(this.x, this.y, this.size * 2 + pulseEffect, 0, Math.PI * 2);
          ctx.fill();
        }
        
        // جسم المحطة الرئيسي (بناء هندسي)
        ctx.fillStyle = currentTheme.substationBase;
        ctx.strokeStyle = brandColors.powerBlue;
        ctx.lineWidth = 2;
        
        // رسم شكل هندسي حسب نوع المحطة
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);
        
        if (this.type === 'primary') {
          // شكل سداسي للمحطات الرئيسية
          ctx.beginPath();
          for (let i = 0; i < 6; i++) {
            const angle = (i * Math.PI) / 3;
            const radius = this.size;
            ctx.lineTo(
              Math.cos(angle) * radius,
              Math.sin(angle) * radius
            );
          }
          ctx.closePath();
        } else if (this.type === 'converter') {
          // شكل مستطيل لمحولات HVDC
          ctx.fillRect(-this.size * 0.8, -this.size * 0.6, this.size * 1.6, this.size * 1.2);
        } else {
          // شكل دائري للمحطات الفرعية
          ctx.beginPath();
          ctx.arc(0, 0, this.size, 0, Math.PI * 2);
        }
        
        ctx.fill();
        ctx.stroke();
        
        // رسم المحولات داخل المحطة
        this.transformers.forEach(transformer => {
          ctx.fillStyle = brandColors.energyYellow;
          ctx.beginPath();
          ctx.arc(transformer.x - this.x, transformer.y - this.y, transformer.size, 0, Math.PI * 2);
          ctx.fill();
          
          // ملفات المحول
          ctx.strokeStyle = brandColors.transmissionOrange;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(transformer.x - this.x, transformer.y - this.y, transformer.size * 1.5, 0, Math.PI * 2);
          ctx.stroke();
        });
        
        // رسم قواطع الدوائر
        this.circuitBreakers.forEach(breaker => {
          const bx = Math.cos(breaker.angle) * (this.size + 5);
          const by = Math.sin(breaker.angle) * (this.size + 5);
          
          ctx.fillStyle = breaker.state === 'closed' ? brandColors.safetyGreen : brandColors.highVoltagePurple;
          ctx.beginPath();
          ctx.arc(bx, by, 2, 0, Math.PI * 2);
          ctx.fill();
          
          // رسم ذراع القاطع
          ctx.strokeStyle = breaker.state === 'closed' ? brandColors.safetyGreen : brandColors.highVoltagePurple;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(bx, by);
          ctx.lineTo(
            bx + Math.cos(breaker.angle) * 8,
            by + Math.sin(breaker.angle) * 8
          );
          ctx.stroke();
        });
        
        ctx.restore();
        
        // تسمية مستوى الجهد
        ctx.font = 'bold 10px Arial, sans-serif';
        ctx.fillStyle = currentTheme.text;
        ctx.textAlign = 'center';
        ctx.fillText(this.voltageLevel, this.x, this.y + this.size + 15);
        
        this.pulse += this.pulseSpeed;
        this.rotation += 0.002;
      }
    }

    // خطوط نقل الطاقة (Transmission Lines)
    class TransmissionLine {
      constructor(fromStation, toStation, voltage = 'high') {
        this.from = fromStation;
        this.to = toStation;
        this.voltage = voltage; // 'high', 'ultra-high', 'hvdc'
        this.conductors = voltage === 'hvdc' ? 2 : 3; // عدد الموصلات
        this.powerFlow = Array.from({length: this.conductors}, () => ({
          progress: Math.random(),
          speed: 0.005 + Math.random() * 0.003
        }));
        this.flashProbability = voltage === 'ultra-high' ? 0.0005 : 0.0002;
        this.lastFlash = 0;
      }
      
      draw(ctx) {
        // حساب المسافة والزاوية
        const dx = this.to.x - this.from.x;
        const dy = this.to.y - this.from.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        const angle = Math.atan2(dy, dx);
        
        // رسم كل موصل (سلك)
        for (let i = 0; i < this.conductors; i++) {
          // إزاحة الموصلات بشكل متوازي
          const offset = (i - (this.conductors - 1) / 2) * 8;
          const offsetX = Math.sin(angle) * offset;
          const offsetY = -Math.cos(angle) * offset;
          
          const startX = this.from.x + offsetX;
          const startY = this.from.y + offsetY;
          const endX = this.to.x + offsetX;
          const endY = this.to.y + offsetY;
          
          // تحديد لون الخط حسب الجهد
          let lineColor;
          if (this.voltage === 'hvdc') {
            lineColor = brandColors.highVoltagePurple;
          } else if (this.voltage === 'ultra-high') {
            lineColor = brandColors.transmissionOrange;
          } else {
            lineColor = brandColors.powerBlue;
          }
          
          // رسم الخط الرئيسي
          ctx.strokeStyle = theme === 'dark' 
            ? `${lineColor}${this.voltage === 'hvdc' ? 'CC' : '99'}` 
            : `${lineColor}${this.voltage === 'hvdc' ? '99' : '66'}`;
          ctx.lineWidth = this.voltage === 'ultra-high' ? 3 : 2;
          ctx.setLineDash(this.voltage === 'hvdc' ? [10, 5] : []);
          
          ctx.beginPath();
          ctx.moveTo(startX, startY);
          ctx.lineTo(endX, endY);
          ctx.stroke();
          
          // رسم تدفق الطاقة (نقاط تتحرك)
          const powerFlow = this.powerFlow[i];
          powerFlow.progress += powerFlow.speed;
          if (powerFlow.progress > 1) powerFlow.progress = 0;
          
          const flowX = startX + (endX - startX) * powerFlow.progress;
          const flowY = startY + (endY - startY) * powerFlow.progress;
          
          // تأثير توهج لتدفق الطاقة
          const flowGradient = ctx.createRadialGradient(
            flowX, flowY, 0,
            flowX, flowY, 6
          );
          flowGradient.addColorStop(0, brandColors.energyYellow);
          flowGradient.addColorStop(1, 'transparent');
          
          ctx.fillStyle = flowGradient;
          ctx.beginPath();
          ctx.arc(flowX, flowY, 6, 0, Math.PI * 2);
          ctx.fill();
          
          // نقطة الطاقة المتحركة
          ctx.fillStyle = brandColors.energyYellow;
          ctx.beginPath();
          ctx.arc(flowX, flowY, 3, 0, Math.PI * 2);
          ctx.fill();
          
          // تأثير شرر عشوائي للجهد العالي
          if (Math.random() < this.flashProbability && Date.now() - this.lastFlash > 1000) {
            this.createFlash(ctx, flowX, flowY);
            this.lastFlash = Date.now();
          }
        }
        
        ctx.setLineDash([]);
        
        // رسم أبراج النقل في منتصف الخطوط الطويلة
        if (distance > 200) {
          const midX = (this.from.x + this.to.x) / 2;
          const midY = (this.from.y + this.to.y) / 2;
          this.drawTransmissionTower(ctx, midX, midY, angle);
        }
      }
      
      createFlash(ctx, x, y) {
        // تأثير فلاش كهربائي
        const flashRadius = 15 + Math.random() * 10;
        const flashGradient = ctx.createRadialGradient(
          x, y, 0,
          x, y, flashRadius
        );
        flashGradient.addColorStop(0, 'rgba(255, 255, 255, 0.9)');
        flashGradient.addColorStop(0.5, brandColors.energyYellow + 'CC');
        flashGradient.addColorStop(1, 'transparent');
        
        ctx.fillStyle = flashGradient;
        ctx.beginPath();
        ctx.arc(x, y, flashRadius, 0, Math.PI * 2);
        ctx.fill();
        
        // خطوط فلاش متفرقة
        for (let i = 0; i < 5; i++) {
          const angle = Math.random() * Math.PI * 2;
          const length = 10 + Math.random() * 15;
          
          ctx.strokeStyle = brandColors.energyYellow;
          ctx.lineWidth = 1 + Math.random();
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(
            x + Math.cos(angle) * length,
            y + Math.sin(angle) * length
          );
          ctx.stroke();
        }
      }
      
      drawTransmissionTower(ctx, x, y, lineAngle) {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(lineAngle + Math.PI/2);
        
        // رسم برج النقل (شكل مثلث)
        ctx.fillStyle = currentTheme.substationBase;
        ctx.strokeStyle = brandColors.constructionGray;
        ctx.lineWidth = 2;
        
        // قاعدة البرج
        ctx.beginPath();
        ctx.moveTo(-12, 0);
        ctx.lineTo(0, -40);
        ctx.lineTo(12, 0);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        
        // عزللات (عوازل)
        for (let i = -1; i <= 1; i++) {
          const insulatorX = i * 8;
          ctx.fillStyle = brandColors.safetyGreen;
          ctx.beginPath();
          ctx.moveTo(insulatorX, -15);
          ctx.lineTo(insulatorX - 2, -25);
          ctx.lineTo(insulatorX + 2, -25);
          ctx.closePath();
          ctx.fill();
        }
        
        ctx.restore();
      }
    }

    // عناصر توليد الطاقة المتجددة
    class RenewableEnergyElement {
      constructor(x, y, type) {
        this.x = x;
        this.y = y;
        this.type = type; // 'solar', 'wind'
        this.rotation = 0;
        this.rotationSpeed = type === 'wind' ? 0.02 : 0;
        this.active = true;
        this.output = Math.random() * 0.8 + 0.2; // مستوى الإنتاج
      }
      
      draw(ctx) {
        if (this.type === 'solar') {
          this.drawSolarPanel(ctx);
        } else {
          this.drawWindTurbine(ctx);
        }
        
        this.rotation += this.rotationSpeed;
      }
      
      drawSolarPanel(ctx) {
        ctx.save();
        ctx.translate(this.x, this.y);
        
        // إطار اللوح الشمسي
        ctx.fillStyle = brandColors.constructionGray;
        ctx.fillRect(-25, -12, 50, 24);
        
        // الخلايا الشمسية
        const cellCount = 6;
        const cellWidth = 40 / cellCount;
        
        for (let i = 0; i < cellCount; i++) {
          const cellX = -20 + i * cellWidth;
          
          // تدرج لوني للخلية الشمسية
          const cellGradient = ctx.createLinearGradient(cellX, -10, cellX, 10);
          cellGradient.addColorStop(0, brandColors.solarGold);
          cellGradient.addColorStop(0.5, brandColors.energyYellow);
          cellGradient.addColorStop(1, brandColors.solarGold);
          
          ctx.fillStyle = cellGradient;
          ctx.fillRect(cellX, -10, cellWidth - 2, 20);
          
          // خطوط توصيل
          ctx.strokeStyle = brandColors.powerBlue;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(cellX + cellWidth/2, 10);
          ctx.lineTo(cellX + cellWidth/2, 15);
          ctx.stroke();
        }
        
        // تأثير ضوء الشمس إذا كان نشط
        if (this.active) {
          const sunGradient = ctx.createRadialGradient(
            0, -30, 0,
            0, -30, 40
          );
          sunGradient.addColorStop(0, 'rgba(255, 204, 0, 0.3)');
          sunGradient.addColorStop(1, 'transparent');
          
          ctx.fillStyle = sunGradient;
          ctx.beginPath();
          ctx.arc(0, -30, 40, 0, Math.PI * 2);
          ctx.fill();
          
          // خطوط ضوئية
          for (let i = 0; i < 8; i++) {
            const angle = (i * Math.PI) / 4;
            ctx.strokeStyle = `rgba(255, 204, 0, ${0.3 + this.output * 0.2})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(0, -30);
            ctx.lineTo(
              Math.cos(angle) * 35,
              -30 + Math.sin(angle) * 35
            );
            ctx.stroke();
          }
        }
        
        ctx.restore();
      }
      
      drawWindTurbine(ctx) {
        ctx.save();
        ctx.translate(this.x, this.y);
        
        // برج التوربين
        ctx.fillStyle = brandColors.constructionGray;
        ctx.fillRect(-4, 0, 8, 60);
        
        // كبينة التوربين
        ctx.fillStyle = currentTheme.substationBase;
        ctx.fillRect(-15, 60, 30, 20);
        
        // شفرات التوربين
        ctx.save();
        ctx.translate(0, 70);
        ctx.rotate(this.rotation);
        
        // مركز الشفرات
        ctx.fillStyle = brandColors.windCyan;
        ctx.beginPath();
        ctx.arc(0, 0, 8, 0, Math.PI * 2);
        ctx.fill();
        
        // ثلاث شفرات
        for (let i = 0; i < 3; i++) {
          const angle = (i * Math.PI * 2) / 3;
          ctx.save();
          ctx.rotate(angle);
          
          // شكل الشفرة (منحني)
          ctx.fillStyle = brandColors.windCyan;
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.bezierCurveTo(5, 5, 35, 15, 45, 0);
          ctx.bezierCurveTo(35, -15, 5, -5, 0, 0);
          ctx.fill();
          
          ctx.restore();
        }
        
        ctx.restore();
        
        // تأثير دوران الهواء
        if (this.active) {
          const windGradient = ctx.createRadialGradient(
            0, 70, 10,
            0, 70, 60
          );
          windGradient.addColorStop(0, `rgba(0, 204, 204, ${0.2 + this.output * 0.2})`);
          windGradient.addColorStop(1, 'transparent');
          
          ctx.fillStyle = windGradient;
          ctx.beginPath();
          ctx.arc(0, 70, 60, 0, Math.PI * 2);
          ctx.fill();
        }
        
        ctx.restore();
      }
    }

    // عناصر إنشائية (معدات مقاولات)
    class ConstructionElement {
      constructor(x, y, type) {
        this.x = x;
        this.y = y;
        this.type = type; // 'crane', 'excavator', 'generator'
        this.animation = 0;
        this.animationSpeed = 0.05;
        this.active = Math.random() > 0.5;
      }
      
      draw(ctx) {
        ctx.save();
        ctx.translate(this.x, this.y);
        
        if (this.type === 'crane') {
          this.drawCrane(ctx);
        } else if (this.type === 'generator') {
          this.drawGenerator(ctx);
        }
        
        this.animation += this.animationSpeed;
        ctx.restore();
      }
      
      drawCrane(ctx) {
        // قاعدة الرافعة
        ctx.fillStyle = brandColors.constructionGray;
        ctx.fillRect(-20, 0, 40, 10);
        
        // برج الرافعة
        ctx.fillRect(-8, 10, 16, 80);
        
        // ذراع الرافعة
        const armLength = 60;
        const armAngle = Math.sin(this.animation) * 0.3;
        
        ctx.save();
        ctx.translate(0, 90);
        ctx.rotate(armAngle);
        
        // الذراع الرئيسي
        ctx.fillStyle = brandColors.constructionGray;
        ctx.fillRect(0, -6, armLength, 12);
        
        // خط الرافعة مع الحمولة
        ctx.strokeStyle = brandColors.powerBlue;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(armLength - 10, 0);
        ctx.lineTo(armLength - 10, 30);
        ctx.stroke();
        
        // الحمولة (مثل محول كهربائي)
        ctx.fillStyle = brandColors.energyYellow;
        ctx.fillRect(armLength - 15, 30, 10, 15);
        
        ctx.restore();
        
        // كابينة المشغل
        ctx.fillStyle = brandColors.safetyGreen;
        ctx.fillRect(-15, 50, 30, 20);
      }
      
      drawGenerator(ctx) {
        // هيكل المولد
        ctx.fillStyle = currentTheme.substationBase;
        ctx.fillRect(-25, -15, 50, 30);
        
        // شبكة التبريد
        ctx.strokeStyle = brandColors.constructionGray;
        ctx.lineWidth = 1;
        for (let i = -20; i <= 20; i += 5) {
          ctx.beginPath();
          ctx.moveTo(i, -15);
          ctx.lineTo(i, 15);
          ctx.stroke();
        }
        
        // مخرج الطاقة
        ctx.fillStyle = brandColors.powerBlue;
        ctx.fillRect(25, -5, 10, 10);
        
        // تأثير اهتزاز/تشغيل
        if (this.active) {
          const vibration = Math.sin(this.animation * 5) * 2;
          ctx.translate(vibration, 0);
          
          // توهج من فتحات التبريد
          for (let i = -15; i <= 15; i += 10) {
            const heatGradient = ctx.createRadialGradient(
              i, 20, 0,
              i, 20, 15
            );
            heatGradient.addColorStop(0, `rgba(255, 102, 0, ${0.3})`);
            heatGradient.addColorStop(1, 'transparent');
            
            ctx.fillStyle = heatGradient;
            ctx.beginPath();
            ctx.arc(i, 20, 15, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
    }

    // شبكة توزيع (Distribution Network)
    class DistributionNode {
      constructor(x, y) {
        this.x = x;
        this.y = y;
        this.size = 8;
        this.connections = [];
        this.pulse = Math.random() * Math.PI * 2;
        this.pulseSpeed = 0.05;
        this.load = 0.3 + Math.random() * 0.7; // حمل الكهرباء
      }
      
      draw(ctx) {
        // تأثير توهج حسب الحمل
        const pulseEffect = Math.sin(this.pulse) * 2 * this.load;
        
        const glow = ctx.createRadialGradient(
          this.x, this.y, 0,
          this.x, this.y, this.size * (1 + this.load) + pulseEffect
        );
        glow.addColorStop(0, theme === 'dark' 
          ? `rgba(255, 153, 0, ${0.3 * this.load})` 
          : `rgba(255, 102, 0, ${0.2 * this.load})`);
        glow.addColorStop(1, 'transparent');
        
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size * (1 + this.load) + pulseEffect, 0, Math.PI * 2);
        ctx.fill();
        
        // العقدة الرئيسية
        ctx.fillStyle = brandColors.transmissionOrange;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        
        // مركز العقدة
        ctx.fillStyle = brandColors.energyYellow;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size * 0.4, 0, Math.PI * 2);
        ctx.fill();
        
        this.pulse += this.pulseSpeed;
      }
    }

    // وظائف التهيئة
    const initializePowerGrid = () => {
      const grid = powerGridRef.current;
      
      // تنظيف المصفوفات
      grid.substations = [];
      grid.transmissionLines = [];
      grid.distributionNodes = [];
      grid.solarPanels = [];
      grid.windTurbines = [];
      grid.constructionElements = [];
      
      // إنشاء محطات رئيسية
      const primaryStationCount = Math.max(2, Math.floor(width / 400));
      for (let i = 0; i < primaryStationCount; i++) {
        const padding = 100;
        grid.substations.push(new Substation(
          padding + (width - padding * 2) * (i / (primaryStationCount - 1 || 1)),
          padding + (height - padding * 2) * Math.random(),
          i === 0 ? 'converter' : 'primary'
        ));
      }
      
      // إنشاء محطات فرعية للتوزيع
      const distributionStationCount = Math.min(15, Math.floor(width * height / 30000));
      for (let i = 0; i < distributionStationCount; i++) {
        grid.substations.push(new Substation(
          50 + Math.random() * (width - 100),
          50 + Math.random() * (height - 100),
          'distribution'
        ));
      }
      
      // إنشاء خطوط نقل بين المحطات
      for (let i = 0; i < grid.substations.length; i++) {
        for (let j = i + 1; j < grid.substations.length; j++) {
          const dx = grid.substations[i].x - grid.substations[j].x;
          const dy = grid.substations[i].y - grid.substations[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          
          // ربط المحطات القريبة
          if (distance < 300) {
            const voltage = grid.substations[i].type === 'primary' || grid.substations[j].type === 'primary' 
              ? 'ultra-high' 
              : grid.substations[i].type === 'converter' || grid.substations[j].type === 'converter'
                ? 'hvdc'
                : 'high';
            
            grid.transmissionLines.push(new TransmissionLine(
              grid.substations[i],
              grid.substations[j],
              voltage
            ));
          }
        }
      }
      
      // إنشاء عقد توزيع
      const nodeCount = Math.min(30, Math.floor(width * height / 15000));
      for (let i = 0; i < nodeCount; i++) {
        grid.distributionNodes.push(new DistributionNode(
          30 + Math.random() * (width - 60),
          30 + Math.random() * (height - 60)
        ));
        
        // ربط عقد التوزيع بأقرب محطة فرعية
        const node = grid.distributionNodes[i];
        let closestStation = null;
        let minDistance = Infinity;
        
        for (const station of grid.substations) {
          if (station.type === 'distribution') {
            const dx = node.x - station.x;
            const dy = node.y - station.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < minDistance && distance < 150) {
              minDistance = distance;
              closestStation = station;
            }
          }
        }
        
        if (closestStation) {
          grid.transmissionLines.push(new TransmissionLine(
            {x: node.x, y: node.y},
            closestStation,
            'high'
          ));
        }
      }
      
      // إضافة عناصر طاقة متجددة
      const renewableCount = Math.min(8, Math.floor(width / 200));
      for (let i = 0; i < renewableCount; i++) {
        if (Math.random() > 0.5) {
          grid.solarPanels.push(new RenewableEnergyElement(
            50 + Math.random() * (width - 100),
            100 + Math.random() * (height - 200),
            'solar'
          ));
        } else {
          grid.windTurbines.push(new RenewableEnergyElement(
            80 + Math.random() * (width - 160),
            80 + Math.random() * (height - 160),
            'wind'
          ));
        }
      }
      
      // إضافة عناصر إنشائية
      const constructionCount = Math.min(6, Math.floor(width / 250));
      for (let i = 0; i < constructionCount; i++) {
        grid.constructionElements.push(new ConstructionElement(
          100 + Math.random() * (width - 200),
          100 + Math.random() * (height - 200),
          Math.random() > 0.5 ? 'crane' : 'generator'
        ));
      }
    };

    // رسم الخلفية المتدرجة
    const drawBackground = () => {
      const gradient = ctx.createLinearGradient(0, 0, width, height);
      
      currentTheme.backgroundGradient.forEach(stop => {
        gradient.addColorStop(stop.pos, stop.color);
      });
      
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);
    };

    // رسم شبكة خلفية (مثل مخططات هندسية)
    const drawEngineeringGrid = () => {
      const gridSize = 50;
      
      ctx.strokeStyle = currentTheme.gridLines;
      ctx.lineWidth = 0.5;
      
      // خطوط أفقية
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }
      
      // خطوط عمودية
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      
      // نقاط تقاطع الشبكة
      ctx.fillStyle = currentTheme.gridLines;
      for (let x = gridSize; x < width; x += gridSize) {
        for (let y = gridSize; y < height; y += gridSize) {
          ctx.beginPath();
          ctx.arc(x, y, 1, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    // رسم شعار الشركة (براند)
    const drawCompanyBranding = () => {
      if (width < 400) return; // لا نرسم الشعار في الشاشات الصغيرة
      
      ctx.save();
      
      // خلفية شفافة للشعار
      ctx.fillStyle = theme === 'dark' 
        ? 'rgba(255, 255, 255, 0.05)' 
        : 'rgba(0, 0, 0, 0.03)';
      ctx.fillRect(20, 20, 180, 70);
      
      // اسم الشركة
      ctx.font = 'bold 16px "Segoe UI", Arial, sans-serif';
      ctx.fillStyle = currentTheme.text;
      ctx.textAlign = 'left';
      ctx.fillText('PowerBuild Contracting Co.', 50, 45);
      
      // وصف الشركة
      ctx.font = '11px "Segoe UI", Arial, sans-serif';
      ctx.fillStyle = currentTheme.text;
      ctx.fillText('Electrical Power Systems • Transmission • Renewable Energy', 50, 65);
      
      // رسم رمز شعار (برق داخل ترس)
      ctx.save();
      ctx.translate(30, 55);
      
      // الترس (رمز المقاولات الصناعية)
      ctx.strokeStyle = brandColors.powerBlue;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, 12, 0, Math.PI * 2);
      ctx.stroke();
      
      // أسنان الترس
      for (let i = 0; i < 8; i++) {
        const angle = (i * Math.PI) / 4;
        ctx.beginPath();
        ctx.moveTo(
          Math.cos(angle) * 12,
          Math.sin(angle) * 12
        );
        ctx.lineTo(
          Math.cos(angle) * 18,
          Math.sin(angle) * 18
        );
        ctx.stroke();
      }
      
      // رمز البرق (الكهرباء)
      ctx.fillStyle = brandColors.energyYellow;
      ctx.beginPath();
      ctx.moveTo(-3, -5);
      ctx.lineTo(0, 2);
      ctx.lineTo(-2, 2);
      ctx.lineTo(1, 7);
      ctx.lineTo(0, 3);
      ctx.lineTo(3, 3);
      ctx.lineTo(-3, -5);
      ctx.closePath();
      ctx.fill();
      
      ctx.restore();
      ctx.restore();
    };

    // دورة الرسوم المتحركة الرئيسية
    const animate = () => {
      drawBackground();
      drawEngineeringGrid();
      
      const grid = powerGridRef.current;
      
      // رسم جميع العناصر بالترتيب المناسب
      
      // 1. خطوط النقل أولاً (في الخلفية)
      grid.transmissionLines.forEach(line => {
        line.draw(ctx);
      });
      
      // 2. عناصر الطاقة المتجددة
      grid.solarPanels.forEach(panel => {
        panel.draw(ctx);
      });
      
      grid.windTurbines.forEach(turbine => {
        turbine.draw(ctx);
      });
      
      // 3. العناصر الإنشائية
      grid.constructionElements.forEach(element => {
        element.draw(ctx);
      });
      
      // 4. عقد التوزيع
      grid.distributionNodes.forEach(node => {
        node.draw(ctx);
      });
      
      // 5. المحطات (في المقدمة)
      grid.substations.forEach(station => {
        station.draw(ctx);
      });
      
      // 6. شعار الشركة
      drawCompanyBranding();
      
      animationRef.current = requestAnimationFrame(animate);
    };

    // تهيئة وتنظيف
    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      initializePowerGrid();
    };

    window.addEventListener('resize', handleResize);
    initializePowerGrid();
    animate();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      window.removeEventListener('resize', handleResize);
    };
  }, [mounted, theme]);

  if (!mounted) {
    return (
      <div className="fixed inset-0 -z-10 bg-gradient-to-br from-blue-50 to-gray-100 dark:from-gray-900 dark:to-blue-950" />
    );
  }

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 -z-10 animated-bg "
      aria-hidden="true"
    />
  );
}
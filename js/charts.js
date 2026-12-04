/**
 * ARTHAFLOW - ADVANCED CHART ENGINE
 * Mendukung Chart.js (dengan visual gradient premium)
 * dan Canvas Fallback murni jika offline tanpa internet.
 */

class ChartEngine {
  constructor() {
    this.trendChartInstance = null;
    this.categoryChartInstance = null;
    this.chartJsAvailable = typeof Chart !== 'undefined';
  }

  isDarkTheme() {
    return document.documentElement.getAttribute('data-theme') === 'dark';
  }

  getThemeColors() {
    const isDark = this.isDarkTheme();
    return {
      text: isDark ? '#92BDB6' : '#526E67',
      textMain: isDark ? '#F0FDFA' : '#172B27',
      grid: isDark ? 'rgba(153, 246, 228, 0.08)' : 'rgba(23, 43, 39, 0.07)',
      cardBg: isDark ? '#082222' : '#F4F8F5',
      border: isDark ? 'rgba(153, 246, 228, 0.18)' : '#C6D8D0',
      income: isDark ? '#2DD4BF' : '#0F6B51',
      incomeBg: isDark ? 'rgba(45, 212, 191, 0.22)' : 'rgba(15, 107, 81, 0.16)',
      expense: isDark ? '#FB7185' : '#A82D47',
      expenseBg: isDark ? 'rgba(251, 113, 133, 0.22)' : 'rgba(168, 45, 71, 0.15)'
    };
  }

  /**
   * Render Tren Arus Kas (Pemasukan vs Pengeluaran)
   */
  renderTrendChart(canvasId, labels, incomeData, expenseData) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const colors = this.getThemeColors();

    if (this.chartJsAvailable && typeof Chart !== 'undefined') {
      if (this.trendChartInstance) {
        this.trendChartInstance.destroy();
      }

      // Buat gradient visual
      const gradientIncome = ctx.createLinearGradient(0, 0, 0, 300);
      gradientIncome.addColorStop(0, colors.incomeBg);
      gradientIncome.addColorStop(1, 'rgba(16, 185, 129, 0)');

      const gradientExpense = ctx.createLinearGradient(0, 0, 0, 300);
      gradientExpense.addColorStop(0, colors.expenseBg);
      gradientExpense.addColorStop(1, 'rgba(244, 63, 94, 0)');

      this.trendChartInstance = new Chart(ctx, {
        type: 'bar',
        data: {
          labels: labels,
          datasets: [
            {
              label: 'Pemasukan',
              data: incomeData,
              backgroundColor: colors.income,
              borderRadius: 6,
              borderSkipped: false,
              barPercentage: 0.6,
              categoryPercentage: 0.7
            },
            {
              label: 'Pengeluaran',
              data: expenseData,
              backgroundColor: colors.expense,
              borderRadius: 6,
              borderSkipped: false,
              barPercentage: 0.6,
              categoryPercentage: 0.7
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          events: ['mousemove', 'mouseout', 'click'],
          plugins: {
            legend: {
              position: 'top',
              align: 'end',
              labels: {
                color: colors.text,
                font: { family: 'Plus Jakarta Sans', size: 12, weight: '600' },
                boxWidth: 12,
                boxHeight: 12,
                useBorderRadius: true,
                borderRadius: 3
              }
            },
            tooltip: {
              backgroundColor: colors.cardBg,
              titleColor: colors.textMain,
              bodyColor: colors.text,
              borderColor: colors.border,
              borderWidth: 1,
              padding: 12,
              boxPadding: 6,
              usePointStyle: true,
              callbacks: {
                label: function(context) {
                  const val = context.parsed.y || 0;
                  return ` ${context.dataset.label}: Rp ${val.toLocaleString('id-ID')}`;
                }
              }
            }
          },
          scales: {
            x: {
              grid: { display: false },
              ticks: {
                color: colors.text,
                font: { family: 'Plus Jakarta Sans', size: 11 }
              }
            },
            y: {
              grid: { color: colors.grid, drawBorder: false },
              ticks: {
                color: colors.text,
                font: { family: 'Plus Jakarta Sans', size: 11 },
                callback: function(val) {
                  if (val >= 1000000) return (val / 1000000).toFixed(1) + ' jt';
                  if (val >= 1000) return (val / 1000).toFixed(0) + ' rb';
                  return val;
                }
              }
            }
          }
        }
      });
    } else {
      // Standalone Fallback Canvas Renderer
      this.drawTrendFallback(canvas, labels, incomeData, expenseData, colors);
    }
  }

  /**
   * Render Distribusi Kategori (Doughnut Chart)
   */
  renderCategoryChart(canvasId, categoriesData) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const colors = this.getThemeColors();

    if (!categoriesData || categoriesData.length === 0) {
      if (this.categoryChartInstance) {
        this.categoryChartInstance.destroy();
        this.categoryChartInstance = null;
      }
      if (this.chartJsAvailable && typeof Chart !== 'undefined') {
        const isDark = this.isDarkTheme();
        const placeholderColor = isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(15, 23, 42, 0.08)';
        this.categoryChartInstance = new Chart(ctx, {
          type: 'doughnut',
          data: {
            labels: ['Kosong'],
            datasets: [
              {
                data: [1],
                backgroundColor: [placeholderColor],
                borderColor: colors.cardBg,
                borderWidth: 2,
                hoverOffset: 0
              }
            ]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '74%',
            animation: false,
            plugins: {
              legend: { display: false },
              tooltip: { enabled: false }
            }
          }
        });
      } else {
        this.drawEmptyChart(canvas, '');
      }
      return;
    }

    const labels = categoriesData.map(c => c.name);
    const data = categoriesData.map(c => c.amount);
    const bgColors = categoriesData.map(c => c.color);

    if (this.chartJsAvailable && typeof Chart !== 'undefined') {
      if (this.categoryChartInstance) {
        this.categoryChartInstance.destroy();
      }

      this.categoryChartInstance = new Chart(ctx, {
        type: 'doughnut',
        data: {
          labels: labels,
          datasets: [
            {
              data: data,
              backgroundColor: bgColors,
              borderColor: colors.cardBg,
              borderWidth: 2,
              hoverOffset: 6
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          events: ['mousemove', 'mouseout', 'click'],
          cutout: '72%',
          plugins: {
            legend: {
              display: false // Menggunakan custom modern legend di HTML
            },
            tooltip: {
              backgroundColor: colors.cardBg,
              titleColor: colors.textMain,
              bodyColor: colors.text,
              borderColor: colors.border,
              borderWidth: 1,
              padding: 12,
              callbacks: {
                label: function(context) {
                  const val = context.parsed || 0;
                  const total = context.dataset.data.reduce((a, b) => a + b, 0);
                  const pct = total > 0 ? ((val / total) * 100).toFixed(1) : 0;
                  return ` ${context.label}: Rp ${val.toLocaleString('id-ID')} (${pct}%)`;
                }
              }
            }
          }
        }
      });
    } else {
      // Standalone Fallback Canvas Renderer
      this.drawDoughnutFallback(canvas, categoriesData, colors);
    }
  }

  /**
   * Fallback Canvas Renderer untuk Bar Trend jika Chart.js CDN tidak ada
   */
  drawTrendFallback(canvas, labels, incomeData, expenseData, colors) {
    const ctx = canvas.getContext('2d');
    const width = canvas.parentElement.clientWidth || 500;
    const height = canvas.parentElement.clientHeight || 260;
    
    // High DPI Canvas Scaling
    const dpr = window.devicePixelRatio || 1;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    ctx.clearRect(0, 0, width, height);

    const padLeft = 60;
    const padRight = 20;
    const padTop = 30;
    const padBottom = 40;
    const chartW = width - padLeft - padRight;
    const chartH = height - padTop - padBottom;

    const maxVal = Math.max(...incomeData, ...expenseData, 1000000);
    const count = labels.length;
    if (count === 0) return;

    // Grid horizontal
    ctx.strokeStyle = colors.grid;
    ctx.lineWidth = 1;
    const gridLines = 4;
    for (let i = 0; i <= gridLines; i++) {
      const y = padTop + (chartH / gridLines) * i;
      ctx.beginPath();
      ctx.moveTo(padLeft, y);
      ctx.lineTo(width - padRight, y);
      ctx.stroke();

      const labelVal = maxVal * (1 - i / gridLines);
      ctx.fillStyle = colors.text;
      ctx.font = '10px Plus Jakarta Sans, sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText((labelVal / 1000000).toFixed(1) + ' jt', padLeft - 8, y + 4);
    }

    // Draw bars
    const groupW = chartW / count;
    const barW = Math.min(groupW * 0.35, 20);

    labels.forEach((lbl, idx) => {
      const groupX = padLeft + idx * groupW;
      const incH = (incomeData[idx] / maxVal) * chartH;
      const expH = (expenseData[idx] / maxVal) * chartH;

      // Income Bar
      ctx.fillStyle = colors.income;
      ctx.beginPath();
      ctx.roundRect(groupX + groupW * 0.15, padTop + chartH - incH, barW, incH, [4, 4, 0, 0]);
      ctx.fill();

      // Expense Bar
      ctx.fillStyle = colors.expense;
      ctx.beginPath();
      ctx.roundRect(groupX + groupW * 0.15 + barW + 4, padTop + chartH - expH, barW, expH, [4, 4, 0, 0]);
      ctx.fill();

      // X Label
      ctx.fillStyle = colors.text;
      ctx.font = '11px Plus Jakarta Sans, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(lbl, groupX + groupW / 2, height - padBottom + 18);
    });
  }

  /**
   * Fallback Canvas Renderer untuk Doughnut Chart
   */
  drawDoughnutFallback(canvas, categoriesData, colors) {
    const ctx = canvas.getContext('2d');
    const width = canvas.parentElement.clientWidth || 280;
    const height = canvas.parentElement.clientHeight || 240;
    
    const dpr = window.devicePixelRatio || 1;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    ctx.clearRect(0, 0, width, height);

    const centerX = width / 2;
    const centerY = height / 2;
    const radius = Math.min(centerX, centerY) * 0.8;
    const innerRadius = radius * 0.72;

    const total = categoriesData.reduce((sum, c) => sum + c.amount, 0);
    if (total === 0) return;

    let startAngle = -Math.PI / 2;

    categoriesData.forEach(cat => {
      const sliceAngle = (cat.amount / total) * 2 * Math.PI;
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, startAngle, startAngle + sliceAngle);
      ctx.arc(centerX, centerY, innerRadius, startAngle + sliceAngle, startAngle, true);
      ctx.closePath();
      ctx.fillStyle = cat.color;
      ctx.fill();
      startAngle += sliceAngle;
    });

    // Center cutout
    ctx.fillStyle = colors.cardBg;
    ctx.beginPath();
    ctx.arc(centerX, centerY, innerRadius - 2, 0, 2 * Math.PI);
    ctx.fill();
  }

  /**
   * Display empty state inside canvas (Safe for Mobile & High DPR)
   */
  drawEmptyChart(canvas, message = '') {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const parent = canvas.parentElement;
    const width = parent && parent.clientWidth > 0 ? parent.clientWidth : 200;
    const height = parent && parent.clientHeight > 0 ? parent.clientHeight : 190;
    
    // Kunci ukuran CSS agar canvas tidak membesar atau merusak layout mobile
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.maxWidth = width + 'px';
    canvas.style.maxHeight = height + 'px';

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, width, height);

    const colors = this.getThemeColors();
    const centerX = width / 2;
    const centerY = height / 2;
    const radius = Math.min(centerX, centerY) * 0.7;

    // Render lingkaran placeholder tipis dan bersih
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
    ctx.strokeStyle = colors.grid;
    ctx.lineWidth = 8;
    ctx.stroke();

    if (message) {
      ctx.fillStyle = colors.text;
      ctx.font = '11px Plus Jakarta Sans, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(message, centerX, centerY);
    }
  }
}

window.chartEngine = new ChartEngine();

document.addEventListener("DOMContentLoaded", function () {
  const bars = document.querySelectorAll(".bar");
  const maxAmount = Math.max(
    ...Array.from(bars).map((bar) => parseFloat(bar.dataset.amount))
  );
  const chartHeight = 200; // matches CSS height

  bars.forEach((bar) => {
    const amount = parseFloat(bar.dataset.amount);
    const height = (amount / maxAmount) * chartHeight;
    bar.style.height = height + "px";

    const tooltip = bar.querySelector(".tooltip");

    bar.addEventListener("mouseover", function () {
      tooltip.style.opacity = "1";
      if (bar.classList.contains("blue")) {
        bar.style.backgroundColor = "hsl(186, 34%, 75%)";
      } else {
        bar.style.backgroundColor = "hsl(10, 79%, 75%)";
      }
    });

    bar.addEventListener("mouseout", function () {
      tooltip.style.opacity = "0";
      if (bar.classList.contains("blue")) {
        bar.style.backgroundColor = "hsl(186, 34%, 65%)";
      } else {
        bar.style.backgroundColor = "hsl(10, 79%, 65%)";
      }
    });
  });
});

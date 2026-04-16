const width = 650;
const height = 420;
const margin = { top: 50, right: 30, bottom: 60, left: 70 };

const innerWidth = width - margin.left - margin.right;
const innerHeight = height - margin.top - margin.bottom;

const scatterSvg = d3
  .select("#scatterplot")
  .append("svg")
  .attr("width", width)
  .attr("height", height);

const barSvg = d3
  .select("#barchart")
  .append("svg")
  .attr("width", width)
  .attr("height", height);

const scatterG = scatterSvg
  .append("g")
  .attr("transform", `translate(${margin.left},${margin.top})`);

const barG = barSvg
  .append("g")
  .attr("transform", `translate(${margin.left},${margin.top})`);

d3.csv("Teen_Mental_Health_Dataset.csv").then((data) => {
  data.forEach((d) => {
    d.sleep_hours = +d.sleep_hours;
    d.stress_level = +d.stress_level;
    d.depression_label = +d.depression_label;
    d.gender = (d.gender || "").toLowerCase().trim();
  });

  const cleanData = data.filter(
    (d) =>
      !isNaN(d.sleep_hours) &&
      !isNaN(d.stress_level) &&
      !isNaN(d.depression_label)
  );

  const x = d3
    .scaleLinear()
    .domain(d3.extent(cleanData, (d) => d.sleep_hours))
    .nice()
    .range([0, innerWidth]);

  const y = d3
    .scaleLinear()
    .domain(d3.extent(cleanData, (d) => d.stress_level))
    .nice()
    .range([innerHeight, 0]);

  const color = d3
    .scaleOrdinal()
    .domain(["male", "female"])
    .range(["#3b5bdb", "#f06595"]);

  scatterG
    .append("g")
    .attr("transform", `translate(0,${innerHeight})`)
    .call(d3.axisBottom(x));

  scatterG.append("g").call(d3.axisLeft(y));

  scatterSvg
    .append("text")
    .attr("class", "chart-title")
    .attr("x", width / 2)
    .attr("y", 24)
    .attr("text-anchor", "middle")
    .text("Sleep Hours vs Stress Level");

  scatterSvg
    .append("text")
    .attr("class", "axis-label")
    .attr("x", width / 2)
    .attr("y", height - 12)
    .attr("text-anchor", "middle")
    .text("Sleep Hours");

  scatterSvg
    .append("text")
    .attr("class", "axis-label")
    .attr("transform", "rotate(-90)")
    .attr("x", -height / 2)
    .attr("y", 18)
    .attr("text-anchor", "middle")
    .text("Stress Level");

  const legend = scatterSvg
    .append("g")
    .attr("class", "legend")
    .attr("transform", `translate(${width - 150}, ${margin.top})`);

  legend
    .append("circle")
    .attr("cx", 0)
    .attr("cy", 0)
    .attr("r", 5)
    .attr("fill", "#3b5bdb");

  legend
    .append("text")
    .attr("x", 12)
    .attr("y", 4)
    .text("Male");

  legend
    .append("circle")
    .attr("cx", 0)
    .attr("cy", 22)
    .attr("r", 5)
    .attr("fill", "#f06595");

  legend
    .append("text")
    .attr("x", 12)
    .attr("y", 26)
    .text("Female");

  const pointLayer = scatterG.append("g");

  const points = pointLayer
    .selectAll("circle")
    .data(cleanData)
    .enter()
    .append("circle")
    .attr("cx", (d) => x(d.sleep_hours))
    .attr("cy", (d) => y(d.stress_level))
    .attr("r", 4)
    .attr("fill", (d) => color(d.gender))
    .attr("opacity", 0.75);

  const fullCounts = [
    {
      label: "No Depression",
      key: 0,
      value: cleanData.filter((d) => d.depression_label === 0).length,
    },
    {
      label: "Depression",
      key: 1,
      value: cleanData.filter((d) => d.depression_label === 1).length,
    },
  ];

  const xBar = d3
    .scaleBand()
    .domain(fullCounts.map((d) => d.label))
    .range([0, innerWidth])
    .padding(0.35);

  const yBar = d3
    .scaleLinear()
    .domain([0, d3.max(fullCounts, (d) => d.value)])
    .nice()
    .range([innerHeight, 0]);

  barG
    .append("g")
    .attr("class", "x-bar-axis")
    .attr("transform", `translate(0,${innerHeight})`)
    .call(d3.axisBottom(xBar));

  barG.append("g").attr("class", "y-bar-axis").call(d3.axisLeft(yBar));

  barSvg
    .append("text")
    .attr("class", "chart-title")
    .attr("x", width / 2)
    .attr("y", 24)
    .attr("text-anchor", "middle")
    .text("Depression Distribution");

  barSvg
    .append("text")
    .attr("class", "axis-label")
    .attr("x", width / 2)
    .attr("y", height - 12)
    .attr("text-anchor", "middle")
    .text("Depression Label");

  barSvg
    .append("text")
    .attr("class", "axis-label")
    .attr("transform", "rotate(-90)")
    .attr("x", -height / 2)
    .attr("y", 18)
    .attr("text-anchor", "middle")
    .text("Count");

  const barLayer = barG.append("g");
  const labelLayer = barG.append("g");

  let clickedBarKey = null;

  function getCounts(filteredData) {
    return [
      {
        label: "No Depression",
        key: 0,
        value: filteredData.filter((d) => d.depression_label === 0).length,
      },
      {
        label: "Depression",
        key: 1,
        value: filteredData.filter((d) => d.depression_label === 1).length,
      },
    ];
  }

  function updateBar(filteredData) {
    const barData = getCounts(filteredData);

    const bars = barLayer.selectAll("rect").data(barData, (d) => d.key);

    bars
      .join("rect")
      .attr("x", (d) => xBar(d.label))
      .attr("width", xBar.bandwidth())
      .attr("y", (d) => yBar(d.value))
      .attr("height", (d) => innerHeight - yBar(d.value))
      .attr("fill", (d) => (clickedBarKey === d.key ? "#e69138" : "steelblue"))
      .style("cursor", "pointer")
      .on("click", function (event, d) {
        clickedBarKey = clickedBarKey === d.key ? null : d.key;
        highlightByBar();
        updateBar(filteredData);
      });

    const labels = labelLayer.selectAll("text").data(barData, (d) => d.key);

    labels
      .join("text")
      .attr("class", "bar-label")
      .attr("x", (d) => xBar(d.label) + xBar.bandwidth() / 2)
      .attr("y", (d) => yBar(d.value) - 8)
      .attr("text-anchor", "middle")
      .text((d) => d.value);
  }

  function highlightByBar() {
    if (clickedBarKey === null) {
      points.attr("opacity", 0.75).attr("stroke", "none").attr("stroke-width", 0);
    } else {
      points
        .attr("opacity", (d) => (d.depression_label === clickedBarKey ? 1 : 0.12))
        .attr("stroke", (d) => (d.depression_label === clickedBarKey ? "#111" : "none"))
        .attr("stroke-width", (d) => (d.depression_label === clickedBarKey ? 1 : 0));
    }
  }

  updateBar(cleanData);

  const brush = d3
    .brush()
    .extent([
      [0, 0],
      [innerWidth, innerHeight],
    ])
    .on("brush end", brushed);

  const brushLayer = scatterG.append("g").attr("class", "brush").call(brush);

  function brushed(event) {
    const selection = event.selection;

    if (!selection) {
      points
        .attr("opacity", (d) =>
          clickedBarKey === null
            ? 0.75
            : d.depression_label === clickedBarKey
            ? 1
            : 0.12
        )
        .attr("stroke", (d) =>
          clickedBarKey !== null && d.depression_label === clickedBarKey ? "#111" : "none"
        )
        .attr("stroke-width", (d) =>
          clickedBarKey !== null && d.depression_label === clickedBarKey ? 1 : 0
        );

      updateBar(cleanData);
      return;
    }

    const [[x0, y0], [x1, y1]] = selection;
    const selected = [];

    points.each(function (d) {
      const cx = x(d.sleep_hours);
      const cy = y(d.stress_level);

      const isSelected = cx >= x0 && cx <= x1 && cy >= y0 && cy <= y1;

      if (isSelected) {
        selected.push(d);
      }

      if (clickedBarKey === null) {
        d3.select(this)
          .attr("opacity", isSelected ? 1 : 0.12)
          .attr("stroke", isSelected ? "#111" : "none")
          .attr("stroke-width", isSelected ? 1 : 0);
      } else {
        const matchBar = d.depression_label === clickedBarKey;
        d3.select(this)
          .attr("opacity", isSelected && matchBar ? 1 : 0.08)
          .attr("stroke", isSelected && matchBar ? "#111" : "none")
          .attr("stroke-width", isSelected && matchBar ? 1 : 0);
      }
    });

    updateBar(selected);
  }

  d3.select("#reset").on("click", () => {
    clickedBarKey = null;
    brushLayer.call(brush.move, null);
    points.attr("opacity", 0.75).attr("stroke", "none").attr("stroke-width", 0);
    updateBar(cleanData);
  });
});
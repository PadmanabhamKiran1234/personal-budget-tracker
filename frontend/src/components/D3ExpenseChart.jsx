import React, { useRef, useEffect } from 'react';
import * as d3 from 'd3';


export default function D3ExpenseChart({ data }) {
  const ref = useRef();

  useEffect(() => {
    if (!data) return;
    const parsed = data.map(d => ({ month: d._id, total: d.total }));
    const margin = {top:20,right:20,bottom:30,left:40};
    const width = 800 - margin.left - margin.right;
    const height = 300 - margin.top - margin.bottom;

    d3.select(ref.current).selectAll('*').remove();
    const svg = d3.select(ref.current)
      .attr('viewBox', `0 0 ${width + margin.left + margin.right} ${height + margin.top + margin.bottom}`)
      .append('g').attr('transform', `translate(${margin.left},${margin.top})`);

    const x = d3.scaleBand().domain(parsed.map(d=>d.month)).range([0,width]).padding(0.1);
    const y = d3.scaleLinear().domain([0, d3.max(parsed, d=>d.total) || 0]).nice().range([height,0]);

    svg.append('g').call(d3.axisLeft(y));
    svg.append('g').attr('transform', `translate(0,${height})`).call(d3.axisBottom(x)).selectAll("text").attr("transform","rotate(-45)").style("text-anchor","end");

    svg.selectAll('.bar').data(parsed).enter().append('rect')
      .attr('class','bar')
      .attr('x', d=>x(d.month))
      .attr('y', d=>y(d.total))
      .attr('width', x.bandwidth())
      .attr('height', d=>height - y(d.total))
      .attr('fill', '#3b82f6'); 
  }, [data]);

  return <svg ref={ref} className="w-full"></svg>;
}

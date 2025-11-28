import { PieChart, Pie, Cell, Tooltip, Legend } from 'recharts';

const COLORS = ['#FF4C4C','#FF964F','#FFD93D','#6CE083','#4D96FF','#845EC2','#D64FF3'];

export default function Charts({ data }) {
  return (
    <PieChart width={300} height={300}>
      <Pie 
        data={data} 
        dataKey="value" 
        nameKey="name" 
        cx="50%" 
        cy="50%" 
        outerRadius={100} 
        fill="#8884d8" 
        label
      >
        {data.map((entry, index) => <Cell key={index} fill={COLORS[index % COLORS.length]} />)}
      </Pie>
      <Tooltip/>
      <Legend />
    </PieChart>
  );
}

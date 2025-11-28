import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, Legend, Cell } from 'recharts';

const COLORS = ['#FF4C4C','#FF964F','#FFD93D','#6CE083','#4D96FF','#845EC2','#D64FF3'];

export default function ObjectsChart({ data }) {
  return (
    <BarChart width={400} height={300} data={data} margin={{top:20,right:30,left:20,bottom:5}}>
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="name" />
      <YAxis />
      <Tooltip />
      <Legend />
      <Bar dataKey="count" name="Objects Learned">
        {data.map((entry, index) => <Cell key={index} fill={COLORS[index % COLORS.length]} />)}
      </Bar>
    </BarChart>
  );
}

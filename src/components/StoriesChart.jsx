import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';

const COLORS = ['#FF4C4C','#FF964F','#FFD93D','#6CE083','#4D96FF','#845EC2','#D64FF3'];

export default function StoriesChart({ data }) {
  return (
    <LineChart width={400} height={300} data={data} margin={{top:20,right:30,left:20,bottom:5}}>
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="day" />
      <YAxis />
      <Tooltip />
      <Legend />
      {data.map((line,i) => (
        <Line key={i} type="monotone" dataKey={line.key} stroke={COLORS[i % COLORS.length]} />
      ))}
    </LineChart>
  );
}

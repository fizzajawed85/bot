import React, { useEffect, useState } from 'react';
import { ref, onValue } from 'firebase/database';
import { db } from '../firebase/config';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { UserCheck, BookOpen, Star } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export default function Dashboard() {
  const { user } = useAuth();
  const [objectsLearned, setObjectsLearned] = useState(0);
  const [storiesRead, setStoriesRead] = useState(0);
  const [progressData, setProgressData] = useState([]);
  const [totalObjects, setTotalObjects] = useState(0);
  const [totalStories, setTotalStories] = useState(0);

  useEffect(() => {
    // Listen to objects & stories total count
    const objRef = ref(db, 'objects');
    const storyRef = ref(db, 'stories');
    const favRef = user ? ref(db, `users/${user.uid}/favourites`) : null;

    onValue(objRef, snap => {
      setTotalObjects(snap.exists() ? Object.keys(snap.val()).length : 0);
    });

    onValue(storyRef, snap => {
      setTotalStories(snap.exists() ? Object.keys(snap.val()).length : 0);
    });

    if(favRef){
      onValue(favRef, snap=>{
        const fav = snap.val() || {};
        const userFavObj = fav.objects ? Object.keys(fav.objects).length : 0;
        const userFavStory = fav.stories ? Object.keys(fav.stories).length : 0;

        setObjectsLearned(userFavObj);
        setStoriesRead(userFavStory);

        setProgressData([
          { name: 'Objects Learned', value: totalObjects ? (userFavObj/totalObjects)*100 : 0 },
          { name: 'Stories Read', value: totalStories ? (userFavStory/totalStories)*100 : 0 },
        ]);
      });
    }
  }, [user, totalObjects, totalStories]);

  return (
    <div className="p-6 flex flex-col gap-6">
      <h1 className="text-3xl font-bold heading text-rainbow-purple">Dashboard</h1>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-es-card dark:bg-es-card-dark p-4 rounded-lg shadow-es-md flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-sm text-es-muted dark:text-es-muted-dark">Objects learned</span>
            <span className="text-3xl font-bold text-rainbow-yellow">{objectsLearned}</span>
          </div>
          <UserCheck className="text-rainbow-yellow" />
        </div>

        <div className="bg-es-card dark:bg-es-card-dark p-4 rounded-lg shadow-es-md flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-sm text-es-muted dark:text-es-muted-dark">Stories read</span>
            <span className="text-3xl font-bold text-rainbow-green">{storiesRead}</span>
          </div>
          <BookOpen className="text-rainbow-green" />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Progress Bars */}
        <div className="bg-es-card dark:bg-es-card-dark p-4 rounded-lg shadow-es-md flex flex-col gap-4">
          <h2 className="text-xl font-bold text-rainbow-blue">Progress</h2>
          {progressData.map((item,i)=>(
            <div key={i} className="flex flex-col gap-1">
              <div className="flex justify-between text-sm font-medium">
                <span>{item.name}</span>
                <span>{item.value.toFixed(0)}%</span>
              </div>
              <div className="w-full bg-es-muted dark:bg-es-muted-dark h-4 rounded-full">
                <div className={`h-4 rounded-full transition`} style={{width:`${item.value}%`, background: i===0?'#FFD93D':'#6CE083'}}></div>
              </div>
            </div>
          ))}
        </div>

        {/* Charts */}
        <div className="bg-es-card dark:bg-es-card-dark p-4 rounded-lg shadow-es-md">
          <h2 className="text-xl font-bold text-rainbow-orange mb-2">Overview Chart</h2>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={progressData}>
              <XAxis dataKey="name" stroke="#4D96FF"/>
              <YAxis/>
              <Tooltip />
              <Bar dataKey="value" fill="#FFD93D" />
              <Bar dataKey="value" fill="#6CE083" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* TODO Tasks */}
      <div className="bg-es-card dark:bg-es-card-dark p-4 rounded-lg shadow-es-md">
        <h2 className="text-xl font-bold text-rainbow-green mb-2">Next Tasks</h2>
        <ul className="flex flex-col gap-2">
          <li className="flex items-center gap-2"><UserCheck size={18}/> Learn 5 new objects</li>
          <li className="flex items-center gap-2"><BookOpen size={18}/> Read 2 stories</li>
          <li className="flex items-center gap-2"><Star size={18}/> Collect new Magic Card</li>
        </ul>
      </div>
    </div>
  );
}

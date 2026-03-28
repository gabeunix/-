import schedule from '../data/schedule.json';
import team from '../data/team.json'; 

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50">
      
      {/* 导航栏 (Navigation Bar) */}
      <nav className="flex justify-between items-center p-6 max-w-6xl mx-auto">
        <h1 className="text-2xl font-extrabold text-slate-800 tracking-tight">
          校园佳音
        </h1>
        <div className="space-x-8 text-sm font-medium text-slate-600 hidden md:flex">
          <a href="#about" className="hover:text-blue-600 transition-colors">关于我们</a>
          <a href="#schedule" className="hover:text-blue-600 transition-colors">活动安排</a>
          <a href="#leadership" className="hover:text-blue-600 transition-colors">同工团队</a>
        </div>
        <button className="bg-slate-900 text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-slate-800 transition-colors">
          联系我们
        </button>
      </nav>

      {/* 英雄主图区 (Hero Section) */}
      <main className="flex flex-col items-center justify-center text-center px-6 pt-32 pb-20">
        <h2 className="text-5xl md:text-7xl font-extrabold text-slate-900 tracking-tight mb-6 max-w-4xl leading-tight">
          一个一同在信仰中成长的学生团契
        </h2>
        {/* We incorporated "普渡校园基督徒小组" here as the powerful subtitle */}
        <p className="text-lg md:text-2xl text-slate-600 mb-10 max-w-3xl leading-relaxed">
          校园佳音，普渡校园基督徒小组。
          <span className="block mt-2 text-base text-slate-500">
            加入我们，一同查考圣经，彼此扶持，在校园里建立长久的友谊。
          </span>
        </p>
        <div className="flex space-x-4">
          <button className="bg-blue-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-blue-700 shadow-lg hover:shadow-xl transition-all">
            参加下次查经
          </button>
          <button className="bg-white text-slate-900 border border-slate-200 px-8 py-4 rounded-full text-lg font-semibold hover:bg-slate-50 transition-all">
            了解更多
          </button>
        </div>
      </main>

      {/* 活动安排 (Schedule Section) */}
      <section id="schedule" className="py-20 bg-white w-full border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-6">
          <h3 className="text-3xl font-bold text-slate-900 mb-10 text-center">近期查经安排</h3>
          
          <div className="space-y-6">
            {schedule.map((event) => (
              <div key={event.id} className="flex flex-col md:flex-row bg-slate-50 border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow group cursor-pointer">
                
                {/* 日期和时间 (Date & Time Block) */}
                <div className="md:w-1/4 mb-4 md:mb-0">
                  <p className="text-blue-600 font-bold text-xl group-hover:text-blue-700 transition-colors">{event.date}</p>
                  <p className="text-slate-500 text-sm font-medium mt-1">{event.time}</p>
                </div>
                
                {/* 详细信息 (Details Block) */}
                <div className="md:w-3/4 md:border-l md:border-slate-300 md:pl-6">
                  <h4 className="text-xl font-semibold text-slate-800 mb-2">{event.topic}</h4>
                  <div className="flex flex-col space-y-1 text-slate-600 text-sm">
                    {/* We updated the static "Location:" label to "地点:" */}
                    <p><span className="font-medium text-slate-500 mr-2">地点:</span> {event.location}</p>
                    {/* We updated the static "Led by:" label to "带领人:" */}
                    <p><span className="font-medium text-slate-500 mr-2">带领人:</span> {event.lead}</p>
                  </div>
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 同工团队 (Leadership Section) */}
      <section id="leadership" className="py-20 bg-slate-50 w-full border-t border-slate-200">
        <div className="max-w-6xl mx-auto px-6">
          <h3 className="text-3xl font-bold text-slate-900 mb-12 text-center">认识我们的同工团队</h3>
          
          {/* CSS网格 (CSS Grid) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {team.map((member) => (
              <div key={member.id} className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all flex flex-col items-center text-center border border-slate-100 group">
                
                {/* 头像占位符 (Profile Picture Placeholder) */}
                <div className="w-24 h-24 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-4xl font-bold mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  {member.name.charAt(0)}
                </div>

                <h4 className="text-xl font-bold text-slate-800">{member.name}</h4>
                <p className="text-blue-600 font-medium mb-4 mt-1">{member.role}</p>
                <p className="text-slate-600 text-sm leading-relaxed">{member.bio}</p>
                
              </div>
            ))}

          </div>
        </div>
      </section>
      
    </div>
  );
}
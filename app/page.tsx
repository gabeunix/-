import schedule from '../data/schedule.json';
import team from '../data/team.json'; 

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50">
      
      {/* Navigation Bar */}
      <nav className="flex justify-between items-center p-6 max-w-6xl mx-auto">
        <h1 className="text-2xl font-extrabold text-slate-800 tracking-tight">
          校园佳音
        </h1>
        <div className="space-x-8 text-sm font-medium text-slate-600 hidden md:flex">
          <a href="#about" className="hover:text-blue-600 transition-colors">About Us</a>
          <a href="#schedule" className="hover:text-blue-600 transition-colors">Schedule</a>
          <a href="#leadership" className="hover:text-blue-600 transition-colors">Leadership</a>
        </div>
        <button className="bg-slate-900 text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-slate-800 transition-colors">
          Contact Us
        </button>
      </nav>

      {/* Hero Section */}
      <main className="flex flex-col items-center justify-center text-center px-6 pt-32 pb-20">
        <h2 className="text-5xl md:text-7xl font-extrabold text-slate-900 tracking-tight mb-6 max-w-4xl leading-tight">
          A community of students growing in faith, together.
        </h2>
        <p className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl leading-relaxed">
          Join us as we explore the Bible, support one another, and build lasting friendships on campus.
        </p>
        <div className="flex space-x-4">
          <button className="bg-blue-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-blue-700 shadow-lg hover:shadow-xl transition-all">
            Join Our Next Study
          </button>
          <button className="bg-white text-slate-900 border border-slate-200 px-8 py-4 rounded-full text-lg font-semibold hover:bg-slate-50 transition-all">
            Learn More
          </button>
        </div>
      </main>

      {/* Schedule Section */}
      <section id="schedule" className="py-20 bg-white w-full border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-6">
          <h3 className="text-3xl font-bold text-slate-900 mb-10 text-center">Upcoming Studies</h3>
          
          <div className="space-y-6">
            {schedule.map((event) => (
              <div key={event.id} className="flex flex-col md:flex-row bg-slate-50 border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow group cursor-pointer">
                
                {/* Date & Time Block */}
                <div className="md:w-1/4 mb-4 md:mb-0">
                  <p className="text-blue-600 font-bold text-xl group-hover:text-blue-700 transition-colors">{event.date}</p>
                  <p className="text-slate-500 text-sm font-medium mt-1">{event.time}</p>
                </div>
                
                {/* Details Block */}
                <div className="md:w-3/4 md:border-l md:border-slate-300 md:pl-6">
                  <h4 className="text-xl font-semibold text-slate-800 mb-2">{event.topic}</h4>
                  <div className="flex flex-col space-y-1 text-slate-600 text-sm">
                    <p><span className="font-medium text-slate-500 mr-2">Location:</span> {event.location}</p>
                    <p><span className="font-medium text-slate-500 mr-2">Led by:</span> {event.lead}</p>
                  </div>
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Leadership Section */}
      <section id="leadership" className="py-20 bg-slate-50 w-full border-t border-slate-200">
        <div className="max-w-6xl mx-auto px-6">
          <h3 className="text-3xl font-bold text-slate-900 mb-12 text-center">Meet Our Leadership</h3>
          
          {/* CSS Grid for the Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {team.map((member) => (
              <div key={member.id} className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all flex flex-col items-center text-center border border-slate-100 group">
                
                {/* Profile Picture Placeholder */}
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